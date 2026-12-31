import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred while rendering SellHere.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('SellHere runtime error:', error, info);
  }

  handleReload = () => {
    window.location.hash = '#/';
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#E9DDF5] px-6 py-16 text-center text-[#0B192C]">
          <p className="text-xs font-medium tracking-wide text-[#967238]">SellHere</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">Something went wrong</h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
            {this.state.message}
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="mt-6 inline-flex min-h-[42px] items-center justify-center bg-[#0B192C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#132844]"
          >
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
