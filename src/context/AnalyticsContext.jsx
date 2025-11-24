import React, { createContext, useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";

export const AnalyticsContext = createContext();

export function AnalyticsProvider({ children }) {
  const location = useLocation();

  useEffect(() => {
    // Track page views
    console.log(`Page view: ${location.pathname}`);
    
    // In a real app, send to analytics service
    if (window.gtag) {
      window.gtag('config', 'GA_MEASUREMENT_ID', {
        page_path: location.pathname,
      });
    }
  }, [location]);

  const trackEvent = (action, category, label, value) => {
    console.log(`Event: ${category}.${action}`, { label, value });
    
    if (window.gtag) {
      window.gtag('event', action, {
        event_category: category,
        event_label: label,
        value: value
      });
    }
  };

  return (
    <AnalyticsContext.Provider value={{ trackEvent }}>
      {children}
    </AnalyticsContext.Provider>
  );
}