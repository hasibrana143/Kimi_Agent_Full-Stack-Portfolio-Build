import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertCircle, RefreshCw, Home } from "lucide-react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
      errorInfo: null,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);

    // Log to analytics
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("event", "exception", {
        description: `${error.name}: ${error.message}`,
        fatal: true,
      });
    }

    this.setState({
      error,
      errorInfo,
    });
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  handleGoHome = () => {
    window.location.href = "/";
  };

  handleReportError = () => {
    // Send error report to your error tracking service
    const { error, errorInfo } = this.state;

    if (error && errorInfo) {
      const reportData = {
        error: {
          name: error.name,
          message: error.message,
          stack: error.stack,
        },
        errorInfo: {
          componentStack: errorInfo.componentStack,
        },
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        url: window.location.href,
      };

      // Send to your error tracking service
      console.error("Error Report:", reportData);

      // You can also send this to an API endpoint
      // fetch('/api/errors', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(reportData),
      // });
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-dark flex items-center justify-center p-4">
          <div className="max-w-2xl w-full">
            <div className="bg-dark-light rounded-xl p-8 text-center border border-dark-lighter">
              {/* Error Icon */}
              <div className="mx-auto w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
                <AlertCircle className="w-10 h-10 text-red-500" />
              </div>

              {/* Error Title */}
              <h1 className="text-3xl font-bold text-white mb-4">
                Oops! Something went wrong
              </h1>

              {/* Error Message */}
              <p className="text-gray-300 mb-8 text-lg">
                {this.state.error?.message || "An unexpected error occurred"}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <button
                  onClick={this.handleReset}
                  className="inline-flex items-center px-6 py-3 bg-coral text-white rounded-lg font-medium hover:bg-coral/90 transition-colors"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Try Again
                </button>

                <button
                  onClick={this.handleGoHome}
                  className="inline-flex items-center px-6 py-3 bg-dark border border-dark-lighter text-white rounded-lg font-medium hover:bg-dark-lighter transition-colors"
                >
                  <Home className="w-4 h-4 mr-2" />
                  Go Home
                </button>
              </div>

              {/* Error Details (Collapsible) */}
              <details className="text-left">
                <summary className="cursor-pointer text-gray-400 hover:text-white transition-colors mb-4">
                  Show technical details
                </summary>

                <div className="bg-dark p-4 rounded-lg border border-dark-lighter text-sm">
                  {this.state.error && (
                    <div className="mb-4">
                      <h3 className="text-white font-semibold mb-2">
                        Error Details:
                      </h3>
                      <pre className="text-red-400 text-xs overflow-x-auto">
                        {this.state.error.stack}
                      </pre>
                    </div>
                  )}

                  {this.state.errorInfo && (
                    <div>
                      <h3 className="text-white font-semibold mb-2">
                        Component Stack:
                      </h3>
                      <pre className="text-gray-400 text-xs overflow-x-auto">
                        {this.state.errorInfo.componentStack}
                      </pre>
                    </div>
                  )}
                </div>
              </details>

              {/* Report Error Button */}
              <div className="mt-6">
                <button
                  onClick={this.handleReportError}
                  className="text-gray-400 hover:text-white text-sm underline transition-colors"
                >
                  Report this error
                </button>
              </div>
            </div>

            {/* Additional Help */}
            <div className="text-center mt-8">
              <p className="text-gray-500 text-sm">
                If the problem persists, please try refreshing the page or
                contact support.
              </p>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Global error handler for uncaught errors
if (typeof window !== "undefined") {
  window.addEventListener("error", (event) => {
    console.error("Global error:", event.error);

    // Send to analytics
    if (window.gtag) {
      window.gtag("event", "exception", {
        description: `${event.error.name}: ${event.error.message}`,
        fatal: true,
      });
    }
  });

  window.addEventListener("unhandledrejection", (event) => {
    console.error("Unhandled promise rejection:", event.reason);

    // Send to analytics
    if (window.gtag) {
      window.gtag("event", "exception", {
        description: `Unhandled promise rejection: ${event.reason}`,
        fatal: true,
      });
    }
  });
}
