import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully degrade to static architectural backdrop when WebGL fails.
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_65%_30%,rgba(192,194,201,0.1),transparent_55%)]"
          />
        )
      );
    }

    return this.props.children;
  }
}
