import React, { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: null,
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught an error:', error, errorInfo);
  }

  private handleReload = () => {
    this.setState({ hasError: false, errorMessage: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAFBFC] flex items-center justify-center px-6 py-12 text-[#2D3436]">
          <div className="max-w-md w-full bg-white border border-[#E5E8EB] rounded-xl shadow-sm p-8 text-center space-y-4">
            <h1 className="font-serif font-bold text-2xl text-[#1E3A5F]">
              Something went wrong
            </h1>
            <p className="text-sm text-[#7A8A99]">
              An error occurred while processing your request. Please reload the page and try again.
            </p>
            {this.state.errorMessage && (
              <pre className="text-left text-xs bg-[#F0F2F5] text-[#2D3436] p-3 rounded-lg overflow-x-auto max-h-40">
                {this.state.errorMessage}
              </pre>
            )}
            <button
              type="button"
              onClick={this.handleReload}
              className="px-6 py-2.5 rounded-lg bg-[#1E3A5F] hover:bg-[#162d4b] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
