export interface MetaPulseStatus {
  connected: boolean;
  connectedAt?: string;
  source: string;
  version: string;
}

class MetaPulseSystem {
  private connected = false;
  private connectedAt?: string;
  private readonly listeners: Array<(status: MetaPulseStatus) => void> = [];

  connect(): MetaPulseStatus {
    if (this.connected) {
      return this.getStatus();
    }
    this.connected = true;
    this.connectedAt = new Date().toISOString();

    const status = this.getStatus();

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('bezzlepulse:metapulse-connected', {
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

  getStatus(): MetaPulseStatus {
    return {
      connected: this.connected,
      connectedAt: this.connectedAt,
      source: 'MetaPulse Global Hub',
      version: 'v8.4-system',
    };
  }

  subscribe(listener: (status: MetaPulseStatus) => void): () => void {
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

export const MetaPulse = new MetaPulseSystem();
