export interface SmartTrackerStatus {
  connected: boolean;
  connectedAt?: string;
  pinnedUrl: string;
  partnerRef: string;
}

export const SMART_TRACKER_PINNED_URL =
  'https://smarttrackerv8.com/?tab=tracker&ref=ST-PLGRPB-JOX2';
export const SMART_TRACKER_PARTNER_REF = 'ST-PLGRPB-JOX2';

class SmartTrackerV8System {
  private connected = false;
  private connectedAt?: string;
  private readonly listeners: Array<(status: SmartTrackerStatus) => void> = [];

  connect(): SmartTrackerStatus {
    if (this.connected) {
      return this.getStatus();
    }
    this.connected = true;
    this.connectedAt = new Date().toISOString();

    const status = this.getStatus();

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('bezzlepulse:smarttracker-connected', {
          detail: status,
        }),
      );
    }

    this.listeners.forEach((listener) => {
      try {
        listener(status);
      } catch {
        // ignore subscriber errors
      }
    });

    return status;
  }

  getStatus(): SmartTrackerStatus {
    return {
      connected: this.connected,
      connectedAt: this.connectedAt,
      pinnedUrl: SMART_TRACKER_PINNED_URL,
      partnerRef: SMART_TRACKER_PARTNER_REF,
    };
  }

  getTrackerUrl(): string {
    return SMART_TRACKER_PINNED_URL;
  }

  subscribe(listener: (status: SmartTrackerStatus) => void): () => void {
    this.listeners.push(listener);
    listener(this.getStatus());
    return () => {
      const idx = this.listeners.indexOf(listener);
      if (idx !== -1) {
        this.listeners.splice(idx, 1);
      }
    };
  }
}

export const SmartTrackerV8 = new SmartTrackerV8System();
