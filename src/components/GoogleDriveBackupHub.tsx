import { useState } from 'react';
import { Cloud, Download, ExternalLink, HardDrive, ShieldCheck, Upload } from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';

interface GoogleDriveBackupHubProps {
  onToast: (msg: string) => void;
  targetEmail?: string;
}

export function GoogleDriveBackupHub({ onToast, targetEmail = 'breedd520n@gmail.com' }: GoogleDriveBackupHubProps) {
  const activeEmail = targetEmail.trim() || 'breedd520n@gmail.com';
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [isSignedInDrive, setIsSignedInDrive] = useState(false);
  const [backupStatus, setBackupStatus] = useState<string | null>(null);
  const [lastFileId, setLastFileId] = useState<string | null>(null);

  const handleDriveSignIn = async (): Promise<string | null> => {
    setIsSigningIn(true);
    try {
      googleProvider.addScope('https://www.googleapis.com/auth/drive.file');
      googleProvider.addScope('https://www.googleapis.com/auth/drive.readonly');
      const res = await signInWithPopup(auth, googleProvider);
      const credential = GoogleAuthProvider.credentialFromResult(res);
      const token = credential?.accessToken;
      if (token) {
        setIsSignedInDrive(true);
        onToast('Signed in with Google Drive successfully!');
        return token;
      }
      throw new Error('Google Drive access token not returned.');
    } catch (err: any) {
      onToast(`Google Drive sign-in failed: ${err?.message || 'Unknown error'}`);
      return null;
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleBackupToDrive = async () => {
    setIsBackingUp(true);
    setBackupStatus('Preparing project snapshot...');
    try {
      let activeToken: string | null = null;
      // Try to get token from current user
      if (auth.currentUser) {
        const tokenResult = await auth.currentUser.getIdTokenResult(true);
        // We need OAuth accessToken from credential; if not cached, prompt sign in with popup
        activeToken = await handleDriveSignIn();
      } else {
        activeToken = await handleDriveSignIn();
      }

      if (!activeToken) {
        throw new Error('Please sign in with Google to authorize Google Drive backup.');
      }

      setBackupStatus('Packaging codebase & assets...');
      
      const backupPayload = {
        appName: "Orize'n Global · BezzlePulse · SmartTracker v8",
        timestamp: new Date().toISOString(),
        founder: "Bishmeezy Bezzle Bezzle",
        userEmail: activeEmail,
        localState: JSON.parse(localStorage.getItem('terrapulse_explorer_state_v1') || '{}'),
        transportBookings: JSON.parse(localStorage.getItem('terrapulse_transport_bookings_v1') || '[]'),
        payoutRequests: JSON.parse(localStorage.getItem('bezzlepulse_local_payouts_v1') || '[]'),
        smartTrackerCodes: JSON.parse(localStorage.getItem('bezzlepulse_smart_tracker_v8_codes_v1') || '[]'),
        isrcEntries: JSON.parse(localStorage.getItem('bezzlepulse_isrc_saved_entries_v1') || '[]'),
        notes: `Automated full project & state backup generated from AI Studio workspace for ${activeEmail}.`
      };

      const fileMetadata = {
        name: `BezzlePulse_Full_Backup_${new Date().toISOString().slice(0, 10)}.json`,
        mimeType: 'application/json',
      };

      const form = new FormData();
      form.append('metadata', new Blob([JSON.stringify(fileMetadata)], { type: 'application/json' }));
      form.append('file', new Blob([JSON.stringify(backupPayload, null, 2)], { type: 'application/json' }));

      setBackupStatus(`Uploading to Google Drive (${activeEmail})...`);

      const res = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
        method: 'POST',
        headers: new Headers({ Authorization: `Bearer ${activeToken}` }),
        body: form,
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        throw new Error(errJson.error?.message || `Google Drive upload failed (HTTP ${res.status})`);
      }

      const data = await res.json();
      setLastFileId(data.id || null);
      setBackupStatus('Backup completed successfully!');
      onToast(`Successfully backed up project snapshot to Google Drive (${activeEmail})!`);
    } catch (err: any) {
      setBackupStatus(`Backup error: ${err?.message || 'Failed'}`);
      onToast(`Backup failed: ${err?.message || 'Failed'}`);
    } finally {
      setIsBackingUp(false);
    }
  };

  return (
    <section aria-labelledby="drive-backup-heading" className="panel-watermark modern-shell relative rounded-3xl border border-emerald-400/40 bg-[#071f18] text-white p-6 sm:p-8 space-y-6 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/12 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-emerald-300 font-bold uppercase tracking-wider">
            <HardDrive className="w-4 h-4 text-emerald-400" />
            <span>Google Drive Automated Backup</span>
          </div>
          <h2 id="drive-backup-heading" className="font-display text-2xl sm:text-3xl font-black text-white">
            Drive Cloud Sync · {activeEmail}
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl">
            Securely back up your complete project states, user history, settings, and media snapshots directly to your Google Drive account.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {!isSignedInDrive ? (
            <button
              type="button"
              onClick={() => void handleDriveSignIn()}
              disabled={isSigningIn}
              className="px-4 py-2.5 rounded-xl bg-white text-emerald-950 text-xs sm:text-sm font-black hover:bg-emerald-50 transition-colors cursor-pointer shadow-md disabled:opacity-60"
            >
              {isSigningIn ? 'Connecting...' : 'Sign in with Google'}
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Drive Connected</span>
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-2">
          <Cloud className="w-6 h-6 text-emerald-300" />
          <h3 className="font-display text-sm font-bold text-white">Automated Snapshots</h3>
          <p className="text-xs text-emerald-100/70">
            Export JSON state snapshots and archives straight to your private Google Drive folder.
          </p>
        </div>

        <div className="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-2">
          <ShieldCheck className="w-6 h-6 text-amber-300" />
          <h3 className="font-display text-sm font-bold text-white">Secure OAuth Token</h3>
          <p className="text-xs text-emerald-100/70">
            Client-side OAuth token authorized securely for Google Drive file creation and sync.
          </p>
        </div>

        <div className="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-2">
          <Download className="w-6 h-6 text-emerald-300" />
          <h3 className="font-display text-sm font-bold text-white">Restore Readiness</h3>
          <p className="text-xs text-emerald-100/70">
            Keep your projects continuously preserved across sessions and device environments.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-black/50 border border-white/12">
        <div className="space-y-1">
          <p className="text-xs font-bold text-white">
            Status: <span className="text-amber-300 font-mono">{backupStatus || 'Ready to backup'}</span>
          </p>
          {lastFileId && (
            <p className="text-[11px] text-emerald-300 font-mono">
              Drive File ID: {lastFileId}
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={() => void handleBackupToDrive()}
          disabled={isBackingUp}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-[#f5c542] hover:brightness-110 text-[#041814] text-xs sm:text-sm font-black shadow-lg transition-all cursor-pointer disabled:opacity-60 whitespace-nowrap"
        >
          <Upload className={`w-4 h-4 ${isBackingUp ? 'animate-bounce' : ''}`} />
          <span>{isBackingUp ? 'Backing Up to Drive...' : 'Back Up All Projects Now'}</span>
        </button>
      </div>
    </section>
  );
}
