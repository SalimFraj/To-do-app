import React from "react";

export default function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="error-fallback" role="alert">
      <div className="error-content">
        <h2>Something went wrong</h2>
        <pre className="error-message">{error.message}</pre>
        <div className="error-actions">
          <button onClick={resetErrorBoundary} className="btn large">
            Try again
          </button>
          <button 
            onClick={() => window.location.href = '/'} 
            className="btn large secondary"
          >
            Go home
          </button>
        </div>
      </div>
    </div>
  );
}