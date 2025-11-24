import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { TodoProvider } from "./context/TodoContext";
import { AuthProvider } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";
import { AnalyticsProvider } from "./context/AnalyticsContext";
import ErrorFallback from "./components/ErrorFallback";
import "./index.css";

// Simple error boundary for fallback
class SimpleErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={new Error("Something went wrong")} resetErrorBoundary={() => window.location.reload()} />;
    }
    return this.props.children;
  }
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <SimpleErrorBoundary>
        <AnalyticsProvider>
          <NotificationProvider>
            <AuthProvider>
              <ThemeProvider>
                <TodoProvider>
                  <App />
                </TodoProvider>
              </ThemeProvider>
            </AuthProvider>
          </NotificationProvider>
        </AnalyticsProvider>
      </SimpleErrorBoundary>
    </BrowserRouter>
  </React.StrictMode>
);