import React, { Suspense, useContext, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Loading from "./components/Loading";
import NotificationCenter from "./components/NotificationCenter";
import KeyboardShortcuts from "./components/KeyboardShortcuts";
import { AuthContext } from "./context/AuthContext";

const Home = React.lazy(() => import("./pages/Home"));
const ToDo = React.lazy(() => import("./pages/ToDo"));
const Contact = React.lazy(() => import("./pages/Contact"));
const Login = React.lazy(() => import("./pages/Login"));
const Settings = React.lazy(() => import("./pages/Settings"));

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useContext(AuthContext);
  return isAuthenticated ? children : <Login />;
}

// Hook to update document title based on route
function useDocumentTitle() {
  const location = useLocation();
  
  useEffect(() => {
    const titles = {
      '/': 'Tidy - Your Personal Task Manager',
      '/todo': 'Tidy - To-Do List',
      '/contact': 'Tidy - Contact',
      '/login': 'Tidy - Sign In',
      '/settings': 'Tidy - Settings'
    };
    
    document.title = titles[location.pathname] || 'Tidy - Task Manager';
  }, [location]);
}

function AppContent() {
  useDocumentTitle();
  
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/todo" element={<ProtectedRoute><ToDo /></ProtectedRoute>} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        <Route path="*" element={<div className="not-found">Page not found</div>} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <div className="app-root">
      <KeyboardShortcuts />
      <NotificationCenter />
      
      <Header />
      <main className="container">
        <AppContent />
      </main>
      <footer className="footer">
        <div className="footer-content">
          <span>Made with ❤️ — Tidy App v2.0</span>
          <div className="footer-links">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}