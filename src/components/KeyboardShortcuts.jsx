import React, { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TodoContext } from "../context/TodoContext";
import { NotificationContext } from "../context/NotificationContext";

export default function KeyboardShortcuts() {
  const navigate = useNavigate();
  const { addTask } = useContext(TodoContext);
  const { addNotification } = useContext(NotificationContext);

  useEffect(() => {
    const handleKeyPress = (e) => {
      // Ctrl/Cmd + K for quick add
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const text = prompt('Quick add task:');
        if (text) {
          addTask({ text, priority: 'medium' });
          addNotification({
            title: 'Task added',
            message: `"${text}" was added successfully`,
            type: 'success'
          });
        }
      }

      // Navigation shortcuts
      if (e.altKey) {
        switch(e.key) {
          case '1':
            e.preventDefault();
            navigate('/');
            break;
          case '2':
            e.preventDefault();
            navigate('/todo');
            break;
          case '3':
            e.preventDefault();
            navigate('/contact');
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [navigate, addTask, addNotification]);

  return null; // This component doesn't render anything
}