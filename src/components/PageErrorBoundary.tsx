import * as React from "react";

interface State { error: Error | null }

/** Shows a friendly reload screen instead of a blank white page when a page fails to load. */
export default class PageErrorBoundary extends React.Component<{ children: React.ReactNode; resetKey?: string }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    console.error("Page failed to load:", error);
  }

  componentDidUpdate(prev: { resetKey?: string }) {
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null });
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 text-center">
        <h1 className="mb-2 font-display text-2xl font-semibold">This page didn't load</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Your connection may have dropped or the site was just updated. Reload to try again.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => window.location.reload()}
            className="min-h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground"
          >
            Reload page
          </button>
          <a href="/" className="flex min-h-11 items-center rounded-full border border-border px-6 text-sm font-medium">
            Home
          </a>
        </div>
      </div>
    );
  }
}
