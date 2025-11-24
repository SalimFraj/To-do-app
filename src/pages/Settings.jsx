import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";
import { TodoContext } from "../context/TodoContext";

export default function Settings() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { user, logout } = useContext(AuthContext);
  const { tasks, clearCompleted } = useContext(TodoContext);

  const completedCount = tasks.filter(t => t.done).length;
  const totalCount = tasks.length;

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      localStorage.removeItem("tidy:app_state");
      localStorage.removeItem("tidy:theme");
      window.location.reload();
    }
  };

  const handleExportData = () => {
    const data = {
      tasks: tasks,
      exportDate: new Date().toISOString(),
      version: '2.0'
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tidy-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section>
      <h2>Settings</h2>
      
      <div className="settings-grid">
        <div className="card">
          <h3>Appearance</h3>
          <div className="setting-item">
            <label>Theme</label>
            <button onClick={toggleTheme} className="btn">
              Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
            </button>
          </div>
        </div>

        <div className="card">
          <h3>Account</h3>
          {user && (
            <div className="setting-item">
              <label>Signed in as</label>
              <div className="user-info-small">
                <img src={user.avatar} alt={user.name} className="user-avatar small" />
                <span>{user.name} ({user.email})</span>
              </div>
              <button onClick={logout} className="btn secondary">
                Sign Out
              </button>
            </div>
          )}
        </div>

        <div className="card">
          <h3>Data Management</h3>
          <div className="setting-item">
            <label>Tasks</label>
            <p className="muted">{totalCount} total tasks ({completedCount} completed)</p>
            <button 
              onClick={clearCompleted} 
              className="btn small"
              disabled={completedCount === 0}
            >
              Clear Completed Tasks
            </button>
          </div>
          
          <div className="setting-item">
            <label>Export & Import</label>
            <div className="setting-actions">
              <button onClick={handleExportData} className="btn small">
                Export Data
              </button>
              <button className="btn small secondary" disabled title="Coming soon">
                Import Data
              </button>
            </div>
          </div>

          <div className="setting-item">
            <label>Danger Zone</label>
            <button onClick={handleClearData} className="btn small danger">
              Clear All Data
            </button>
          </div>
        </div>

        <div className="card">
          <h3>About</h3>
          <div className="setting-item">
            <p className="muted">
              Tidy App v2.0<br />
              A beautiful task management application built with React.
            </p>
            <div className="setting-actions">
              <a href="/contact" className="btn small">Contact Support</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}