import React from "react";
import { Link } from "react-router-dom";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error("Application ErrorBoundary caught error:", error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="site-container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
          <h1 className="font-['Manrope'] text-3xl font-bold text-black">
            Something went wrong
          </h1>
          <p className="mt-3 max-w-md font-['Inter'] text-slate-600">
            An unexpected rendering issue occurred. Please reload the page or return to the homepage.
          </p>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-xl bg-[#0b4f4a] px-6 py-3 font-['Poppins'] text-sm font-semibold text-white hover:bg-[#083a36]"
            >
              Reload Page
            </button>
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="rounded-xl border border-[#0b4f4a] px-6 py-3 font-['Poppins'] text-sm font-semibold text-[#0b4f4a]"
            >
              Go Home
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
