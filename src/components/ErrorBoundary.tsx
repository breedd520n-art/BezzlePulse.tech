import React from 'react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
  recoveryAttempts: number;
}

const MAX_AUTO_RECOVERIES = 2;

export class ErrorBoundary extends React.Component<Props, State> {
  private recoveryTimer: number | null = null;

  public state: State = {
    hasError: false,
    message: '',
    recoveryAttempts: 0,
  };

  public static getDerivedStateFromError(error: Error): Partial<State> {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error) {
    console.error('BezzlePulse ErrorBoundary caught:', error);

    // Automatically attempt silent recovery before forcing user intervention
    if (this.state.recoveryAttempts < MAX_AUTO_RECOVERIES && typeof window !== 'undefined') {
      if (this.recoveryTimer !== null) {
        window.clearTimeout(this.recoveryTimer);
      }
      this.recoveryTimer = window.setTimeout(() => {
        this.setState((prev) => ({
          hasError: false,
          message: '',
          recoveryAttempts: prev.recoveryAttempts + 1,
        }));
      }, 900);
    }
  }

  public componentWillUnmount() {
    if (this.recoveryTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.recoveryTimer);
      this.recoveryTimer = null;
    }
  }

  public render() {
    if (this.state.hasError) {
      if (this.state.recoveryAttempts < MAX_AUTO_RECOVERIES) {
        return (
          <div className="min-h-screen bg-[#e9f6f4] text-[#0B2523] flex items-center justify-center p-6">
            <div className="max-w-md w-full bg-white border border-teal-800/15 rounded-2xl p-6 text-center space-y-3 shadow-lg">
              <div className="w-8 h-8 rounded-full border-2 border-[#0F766E] border-t-transparent animate-spin mx-auto" />
              <p className="font-display text-base font-semibold text-[#0B2523]">
                Refreshing BezzlePulse view…
              </p>
            </div>
          </div>
        );
      }

      return (
        <div className="min-h-screen bg-[#FAF7F0] text-[#0B2523] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#E3DAC9] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold text-[#0B2523]">
              Unable to complete request
            </h2>
            <p className="text-sm text-[#526562] leading-relaxed break-words">
              {this.state.message}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() =>
                  this.setState({
                    hasError: false,
                    message: '',
                    recoveryAttempts: 0,
                  })
                }
                className="px-4 py-2 text-sm font-medium bg-[#0F766E] text-white rounded-lg hover:bg-[#0D625B] transition-colors cursor-pointer"
              >
                Retry view
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2 text-sm font-medium bg-[#0B2523] text-[#FAF7F0] rounded-lg hover:bg-[#133B37] transition-colors cursor-pointer"
              >
                Reload application
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
