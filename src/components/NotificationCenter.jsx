import React, { useContext } from "react";
import { NotificationContext } from "../context/NotificationContext";

export default function NotificationCenter() {
  const { notifications, removeNotification } = useContext(NotificationContext);

  if (notifications.length === 0) return null;

  return (
    <div className="notification-center" aria-live="polite">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`notification ${notification.type || "info"}`}
          role="alert"
        >
          <div className="notification-content">
            <strong>{notification.title}</strong>
            {notification.message && <p>{notification.message}</p>}
          </div>
          <button
            onClick={() => removeNotification(notification.id)}
            className="notification-close"
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}