import React from 'react';
import { Link } from 'react-router-dom';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F5F3] text-[#101114] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-black/10 p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C8A45D] font-medium mb-3">
              Ultimate Autos NG
            </p>
            <h1 className="text-2xl font-semibold mb-3">Something went wrong</h1>
            <p className="text-sm text-[#101114]/70 mb-6 leading-relaxed">
              We encountered an error while loading this section. You can return to the homepage or reload the page.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 bg-[#101114] text-white text-sm font-medium hover:bg-[#08090B] transition-colors cursor-pointer"
              >
                Reload Page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false, errorMessage: '' })}
                className="px-5 py-2.5 border border-black/15 text-sm font-medium hover:border-black/40 transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
