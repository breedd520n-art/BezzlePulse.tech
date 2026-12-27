import { useEffect, useRef, useState } from 'react';
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  Mic,
  MicOff,
  Phone,
  PhoneIncoming,
  PhoneOff,
  Video,
  VideoOff,
  Volume2,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type { CallSession } from '../types';

const RTC_CONFIG: RTCConfiguration = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
    { urls: 'stun:stun3.l.google.com:19302' },
    { urls: 'stun:stun.cloudflare.com:3478' },
  ],
};

const RING_TIMEOUT_MS = 45000;
const MAX_SDP_JSON_LENGTH = 15950;

export interface OutgoingCallTarget {
  calleeId: string;
  calleeName: string;
  mode: 'audio' | 'video';
}

interface CallOverlayProps {
  currentUserId: string;
  currentUserName: string;
  outgoingTarget: OutgoingCallTarget | null;
  activeCall: CallSession | null;
  incomingCall: CallSession | null;
  onCallCreated: (call: CallSession) => void;
  onAcceptIncoming: (call: CallSession) => void;
  onDeclineIncoming: (call: CallSession) => Promise<void>;
  onCloseOverlay: (callId?: string) => Promise<void>;
  onToast: (msg: string) => void;
}

export function CallOverlay({
  currentUserId,
  currentUserName,
  outgoingTarget,
  activeCall,
  incomingCall,
  onCallCreated,
  onAcceptIncoming,
  onDeclineIncoming,
  onCloseOverlay,
  onToast,
}: CallOverlayProps) {
  const [micMuted, setMicMuted] = useState(false);
  const [camOff, setCamOff] = useState(false);
  const [effectiveVideo, setEffectiveVideo] = useState(false);
  const [connectionState, setConnectionState] = useState<string>('Connecting...');
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [callStatus, setCallStatus] = useState<CallSession['status']>('ringing');

  const pcRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const remoteStreamRef = useRef<MediaStream | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);
  const activeCallIdRef = useRef<string | undefined>(undefined);
  const processedCandidatesRef = useRef<Set<string>>(new Set());
  const queuedRemoteIceRef = useRef<RTCIceCandidateInit[]>([]);
  const answerAppliedRef = useRef(false);

  const sessionKey = outgoingTarget
    ? `out:${outgoingTarget.calleeId}:${outgoingTarget.mode}`
    : activeCall
      ? `in:${activeCall.id}`
      : null;

  const stopMediaAndPeer = () => {
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => track.stop());
      localStreamRef.current = null;
    }
    if (pcRef.current) {
      try {
        pcRef.current.close();
      } catch {
        // ignore
      }
      pcRef.current = null;
    }
    remoteStreamRef.current = null;
    processedCandidatesRef.current.clear();
    queuedRemoteIceRef.current = [];
    answerAppliedRef.current = false;
  };

  useEffect(() => {
    if (callStatus !== 'active') {
      setElapsedSec(0);
      return;
    }
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [callStatus, sessionKey]);

  // Subtle Web Audio ring tone for incoming call
  useEffect(() => {
    if (!incomingCall || sessionKey) return;
    let ctx: AudioContext | null = null;
    let intervalId: number | null = null;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
        const ringOnce = () => {
          if (!ctx || ctx.state === 'closed') return;
          if (ctx.state === 'suspended') {
            void ctx.resume().catch(() => {});
          }
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(523.25, now);
          osc.frequency.setValueAtTime(659.25, now + 0.16);
          gain.gain.setValueAtTime(0.06, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.46);
        };
        ringOnce();
        intervalId = window.setInterval(ringOnce, 2200);
      }
    } catch {
      // Ignore autoplay restrictions
    }
    return () => {
      if (intervalId !== null) window.clearInterval(intervalId);
      if (ctx) {
        try {
          void ctx.close();
        } catch {
          // ignore
        }
      }
    };
  }, [incomingCall?.id, sessionKey]);

  useEffect(() => {
    if (!sessionKey) {
      stopMediaAndPeer();
      activeCallIdRef.current = undefined;
      setMediaError(null);
      setMicMuted(false);
      setCamOff(false);
      setCallStatus('ringing');
      return;
    }

    let cancelled = false;
    let unsubCallDoc: (() => void) | null = null;
    let unsubCandidates: (() => void) | null = null;
    let ringTimeoutId: number | null = null;

    const isOutgoing = Boolean(outgoingTarget);
    const wantVideo = isOutgoing
      ? outgoingTarget?.mode === 'video'
      : activeCall?.mode === 'video';

    setEffectiveVideo(Boolean(wantVideo));
    setConnectionState(isOutgoing ? 'Setting up call...' : 'Connecting...');
    setMediaError(null);
    setCallStatus(isOutgoing ? 'ringing' : activeCall?.status || 'ringing');

    const flushRemoteIce = async (pc: RTCPeerConnection) => {
      if (!pc.remoteDescription) return;
      const batch = [...queuedRemoteIceRef.current];
      queuedRemoteIceRef.current = [];
      for (const init of batch) {
        try {
          await pc.addIceCandidate(new RTCIceCandidate(init));
        } catch {
          // ignore
        }
      }
    };

    const attachSignaling = (callId: string, pc: RTCPeerConnection, role: 'caller' | 'callee') => {
      activeCallIdRef.current = callId;

      const candQuery = query(collection(db, 'callSessions', callId, 'candidates'));
      unsubCandidates = onSnapshot(
        candQuery,
        (snap) => {
          snap.docChanges().forEach((change) => {
            if (change.type !== 'added') return;
            const data = change.doc.data() as { senderId?: string; candidate?: string };
            if (!data.senderId || data.senderId === currentUserId || !data.candidate) return;
            if (processedCandidatesRef.current.has(change.doc.id)) return;
            processedCandidatesRef.current.add(change.doc.id);
            try {
              const parsed = JSON.parse(data.candidate) as RTCIceCandidateInit;
              if (pc.remoteDescription) {
                void pc.addIceCandidate(new RTCIceCandidate(parsed)).catch(() => {});
              } else {
                queuedRemoteIceRef.current.push(parsed);
              }
            } catch {
              // ignore malformed candidate
            }
          });
        },
        (err) => handleFirestoreError(err, OperationType.LIST, `callSessions/${callId}/candidates`),
      );

      unsubCallDoc = onSnapshot(
        doc(db, 'callSessions', callId),
        async (snap) => {
          if (!snap.exists()) return;
          const data = snap.data() as CallSession;
          setCallStatus(data.status);

          if (data.status === 'active' && ringTimeoutId !== null) {
            window.clearTimeout(ringTimeoutId);
            ringTimeoutId = null;
          }
          if (data.status === 'declined') {
            onToast(`${data.calleeName} declined the call.`);
            await onCloseOverlay(callId);
            return;
          }
          if (data.status === 'ended') {
            await onCloseOverlay(callId);
            return;
          }
          if (role === 'caller' && data.answerSdp && !answerAppliedRef.current) {
            answerAppliedRef.current = true;
            try {
              const parsedAnswer = JSON.parse(data.answerSdp) as RTCSessionDescriptionInit;
              await pc.setRemoteDescription(new RTCSessionDescription(parsedAnswer));
              await flushRemoteIce(pc);
              setConnectionState('Connected');
            } catch {
              answerAppliedRef.current = false;
              setMediaError('Call answer could not be negotiated. Please try calling again.');
            }
          }
        },
        (err) => handleFirestoreError(err, OperationType.GET, `callSessions/${callId}`),
      );
    };

    const startPeer = async () => {
      if (typeof RTCPeerConnection === 'undefined') {
        setMediaError('This browser does not support WebRTC voice/video calls.');
        return;
      }
      if (!navigator.mediaDevices?.getUserMedia) {
        setMediaError('This browser does not support live microphone/camera calls.');
        return;
      }

      let localStream: MediaStream;
      let usingVideo = Boolean(wantVideo);
      try {
        localStream = await navigator.mediaDevices.getUserMedia({
          audio: true,
          video: usingVideo
            ? { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }
            : false,
        });
      } catch (err) {
        const errName = err instanceof Error ? err.name : '';
        if (
          usingVideo &&
          (errName === 'NotFoundError' ||
            errName === 'NotReadableError' ||
            errName === 'OverconstrainedError')
        ) {
          try {
            localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
            usingVideo = false;
            setEffectiveVideo(false);
            onToast('No camera available — continuing as a voice call.');
          } catch (audioErr) {
            const audioMsg = audioErr instanceof Error ? audioErr.message : String(audioErr);
            setMediaError(
              `Microphone permission denied (${audioMsg}). Allow access in your browser bar to speak live.`,
            );
            return;
          }
        } else {
          const msg = err instanceof Error ? err.message : String(err);
          setMediaError(
            `Microphone${usingVideo ? ' / Camera' : ''} permission denied (${msg}). Allow access in your browser bar to speak live.`,
          );
          return;
        }
      }

      if (cancelled) {
        localStream.getTracks().forEach((t) => t.stop());
        return;
      }

      localStreamRef.current = localStream;
      if (localVideoRef.current && usingVideo) {
        localVideoRef.current.srcObject = localStream;
        void localVideoRef.current.play().catch(() => {});
      }

      const pc = new RTCPeerConnection(RTC_CONFIG);
      pcRef.current = pc;

      const remoteStream = new MediaStream();
      remoteStreamRef.current = remoteStream;
      if (remoteVideoRef.current) remoteVideoRef.current.srcObject = remoteStream;
      if (remoteAudioRef.current) remoteAudioRef.current.srcObject = remoteStream;

      localStream.getTracks().forEach((track) => {
        pc.addTrack(track, localStream);
      });

      pc.ontrack = (event) => {
        const incomingTracks = event.streams[0]?.getTracks() || [event.track];
        for (const track of incomingTracks) {
          if (!remoteStream.getTracks().some((t) => t.id === track.id)) {
            remoteStream.addTrack(track);
          }
        }
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = remoteStream;
          void remoteVideoRef.current.play().catch(() => {});
        }
        if (remoteAudioRef.current) {
          remoteAudioRef.current.srcObject = remoteStream;
          void remoteAudioRef.current.play().catch(() => {});
        }
      };

      pc.onconnectionstatechange = () => {
        const st = pc.connectionState;
        if (st === 'connected') setConnectionState('Live P2P Connected');
        else if (st === 'connecting') setConnectionState('Connecting media...');
        else if (st === 'disconnected') setConnectionState('Reconnecting...');
        else if (st === 'failed') {
          setConnectionState('Connection lost');
          setMediaError('Could not establish a direct peer-to-peer connection on this network.');
        }
      };

      pc.oniceconnectionstatechange = () => {
        const st = pc.iceConnectionState;
        if (st === 'connected' || st === 'completed') {
          setConnectionState('Live P2P Connected');
        } else if (st === 'failed') {
          setConnectionState('Network NAT issue');
          setMediaError('Direct call connection failed across networks. Try switching Wi-Fi or mobile data.');
        }
      };

      const pendingLocalIce: string[] = [];
      pc.onicecandidate = (event) => {
        if (!event.candidate) return;
        const candStr = JSON.stringify(event.candidate.toJSON());
        if (candStr.length > 1950) return;
        const resolvedId = activeCallIdRef.current;
        if (!resolvedId) {
          pendingLocalIce.push(candStr);
          return;
        }
        void addDoc(collection(db, 'callSessions', resolvedId, 'candidates'), {
          senderId: currentUserId,
          candidate: candStr,
          createdAt: serverTimestamp(),
        }).catch(() => {});
      };

      try {
        if (isOutgoing && outgoingTarget) {
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          const offerSdp = JSON.stringify({ type: offer.type, sdp: offer.sdp });
          if (offerSdp.length > MAX_SDP_JSON_LENGTH) {
            setMediaError('Call setup payload was too large for this browser. Try a voice call.');
            return;
          }

          const createdRef = await addDoc(collection(db, 'callSessions'), {
            callerId: currentUserId,
            callerName: (currentUserName.trim() || 'Member').slice(0, 60),
            calleeId: outgoingTarget.calleeId,
            calleeName: (outgoingTarget.calleeName.trim() || 'Friend').slice(0, 60),
            participantIds: [currentUserId, outgoingTarget.calleeId],
            mode: usingVideo ? 'video' : 'audio',
            status: 'ringing',
            offerSdp,
            answerSdp: '',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });

          if (cancelled) return;

          activeCallIdRef.current = createdRef.id;
          for (const candStr of pendingLocalIce) {
            void addDoc(collection(db, 'callSessions', createdRef.id, 'candidates'), {
              senderId: currentUserId,
              candidate: candStr,
              createdAt: serverTimestamp(),
            }).catch(() => {});
          }
          pendingLocalIce.length = 0;

          setConnectionState(`Ringing ${outgoingTarget.calleeName}...`);
          onCallCreated({
            id: createdRef.id,
            callerId: currentUserId,
            callerName: currentUserName,
            calleeId: outgoingTarget.calleeId,
            calleeName: outgoingTarget.calleeName,
            participantIds: [currentUserId, outgoingTarget.calleeId],
            mode: usingVideo ? 'video' : 'audio',
            status: 'ringing',
            offerSdp,
            answerSdp: '',
          });

          ringTimeoutId = window.setTimeout(() => {
            if (!answerAppliedRef.current) {
              onToast(`No answer from ${outgoingTarget.calleeName}.`);
              void onCloseOverlay(createdRef.id);
            }
          }, RING_TIMEOUT_MS);

          attachSignaling(createdRef.id, pc, 'caller');
        } else if (activeCall) {
          attachSignaling(activeCall.id, pc, 'callee');
          if (!activeCall.offerSdp) {
            setMediaError('Incoming call signal expired. Ask your friend to call again.');
            return;
          }
          const parsedOffer = JSON.parse(activeCall.offerSdp) as RTCSessionDescriptionInit;
          await pc.setRemoteDescription(new RTCSessionDescription(parsedOffer));
          await flushRemoteIce(pc);
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          const answerSdp = JSON.stringify({ type: answer.type, sdp: answer.sdp });
          if (answerSdp.length > MAX_SDP_JSON_LENGTH) {
            setMediaError('Call answer payload was too large. Try a voice call.');
            return;
          }
          await updateDoc(doc(db, 'callSessions', activeCall.id), {
            status: 'active',
            answerSdp,
            updatedAt: serverTimestamp(),
          });
          setCallStatus('active');
          setConnectionState('Connected');
        }
      } catch (err) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : 'Unable to connect call.';
        setConnectionState('Call failed');
        setMediaError(`Could not complete call setup (${msg}). Please try again.`);
      }
    };

    void startPeer();

    return () => {
      cancelled = true;
      if (ringTimeoutId !== null) window.clearTimeout(ringTimeoutId);
      if (unsubCallDoc) unsubCallDoc();
      if (unsubCandidates) unsubCandidates();
      stopMediaAndPeer();
    };
  }, [sessionKey]);

  const toggleMic = () => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const next = !micMuted;
    stream.getAudioTracks().forEach((t) => {
      t.enabled = !next;
    });
    setMicMuted(next);
  };

  const toggleCam = () => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const next = !camOff;
    stream.getVideoTracks().forEach((t) => {
      t.enabled = !next;
    });
    setCamOff(next);
  };

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Incoming Call Floating Banner
  if (!sessionKey && incomingCall) {
    return (
      <div
        role="alertdialog"
        aria-label={`Incoming ${incomingCall.mode} call from ${incomingCall.callerName}`}
        className="fixed top-20 right-4 sm:right-6 z-[70] w-[calc(100%-2rem)] max-w-sm bg-[#071A18] text-white border border-[#F59E0B]/50 rounded-2xl p-4 shadow-2xl space-y-3"
      >
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#0F766E] flex items-center justify-center shrink-0">
            <PhoneIncoming className="w-5 h-5 text-[#FDE68A]" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-[#FDE68A] font-medium">
              Incoming {incomingCall.mode === 'video' ? 'Video Call' : 'Voice Call'}
            </p>
            <p className="text-sm font-semibold truncate">{incomingCall.callerName}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void onDeclineIncoming(incomingCall)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <PhoneOff className="w-4 h-4" />
            Decline
          </button>
          <button
            type="button"
            onClick={() => onAcceptIncoming(incomingCall)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            {incomingCall.mode === 'video' ? (
              <Video className="w-4 h-4" />
            ) : (
              <Phone className="w-4 h-4" />
            )}
            Answer
          </button>
        </div>
      </div>
    );
  }

  if (!sessionKey) return null;

  const peerName = outgoingTarget
    ? outgoingTarget.calleeName
    : activeCall
      ? activeCall.callerId === currentUserId
        ? activeCall.calleeName
        : activeCall.callerName
      : 'Friend';
  const isVideo = effectiveVideo;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Live ${isVideo ? 'video' : 'voice'} call with ${peerName}`}
      className="fixed inset-0 z-[75] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="w-full max-w-2xl bg-[#071A18] text-white border border-white/15 rounded-3xl overflow-hidden shadow-2xl">
        <audio ref={remoteAudioRef} autoPlay playsInline className="hidden" />

        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-[#FDE68A] font-medium">
              {isVideo ? 'BezzlePulse Live Video' : 'BezzlePulse Voice Call'} · {connectionState}
            </p>
            <h3 className="font-display text-lg font-semibold text-white">{peerName}</h3>
          </div>
          <div className="font-mono-num text-sm text-[#BFD9D4]">
            {callStatus === 'active' ? formatDuration(elapsedSec) : 'Ringing'}
          </div>
        </div>

        <div className="relative bg-[#04110F] aspect-[16/10] flex items-center justify-center overflow-hidden">
          {isVideo ? (
            <>
              <video
                ref={remoteVideoRef}
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
              <video
                ref={localVideoRef}
                autoPlay
                muted
                playsInline
                className="absolute bottom-3 right-3 w-32 sm:w-40 aspect-video object-cover rounded-xl border border-white/25 bg-black shadow-lg"
              />
            </>
          ) : (
            <div className="text-center space-y-3 p-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#0F766E] to-[#D97706] mx-auto flex items-center justify-center text-2xl font-bold shadow-xl">
                {peerName.slice(0, 2).toUpperCase()}
              </div>
              <p className="text-sm font-medium text-[#E2F2EF] flex items-center justify-center gap-1.5">
                <Volume2 className="w-4 h-4 text-[#FDE68A]" />
                {callStatus === 'active'
                  ? 'Live peer-to-peer audio active'
                  : `Calling ${peerName}...`}
              </p>
            </div>
          )}

          {mediaError && (
            <div className="absolute inset-x-4 top-4 bg-red-950/90 border border-red-400/40 text-red-100 text-xs rounded-xl px-4 py-3">
              {mediaError}
            </div>
          )}
        </div>

        <div className="px-5 py-4 bg-[#0B2523] flex items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={toggleMic}
            className={`min-h-[44px] min-w-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
              micMuted
                ? 'bg-amber-500 text-[#071A18]'
                : 'bg-white/10 hover:bg-white/20 text-white'
            }`}
          >
            {micMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            {micMuted ? 'Unmute' : 'Mute'}
          </button>

          {isVideo && (
            <button
              type="button"
              onClick={toggleCam}
              className={`min-h-[44px] min-w-[44px] px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                camOff
                  ? 'bg-amber-500 text-[#071A18]'
                  : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
            >
              {camOff ? <VideoOff className="w-4 h-4" /> : <Video className="w-4 h-4" />}
              {camOff ? 'Camera Off' : 'Camera On'}
            </button>
          )}

          <button
            type="button"
            onClick={() => void onCloseOverlay(activeCallIdRef.current || activeCall?.id)}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <PhoneOff className="w-4 h-4" />
            End Call
          </button>
        </div>
      </div>
    </div>
  );
}
