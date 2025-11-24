import React, { useContext, useMemo, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { TodoContext } from "../context/TodoContext";
import { AuthContext } from "../context/AuthContext";

export default function Home() {
  const { tasks } = useContext(TodoContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((t) => t.done).length;
    const upcoming = tasks.filter((t) => t.dueDate && new Date(t.dueDate) > new Date()).length;
    const today = tasks.filter((t) => {
      if (!t.dueDate) return false;
      return new Date(t.dueDate).toDateString() === new Date().toDateString();
    }).length;
    const overdue = tasks.filter((t) => {
      if (!t.dueDate || t.done) return false;
      return new Date(t.dueDate) < new Date() && 
             new Date(t.dueDate).toDateString() !== new Date().toDateString();
    }).length;
    
    return { total, done, upcoming, today, overdue };
  }, [tasks]);

  function goto(filter) {
    navigate(`/todo?filter=${filter}`);
  }

  const welcomeMessage = user 
    ? `Welcome back, ${user.name}!`
    : "Welcome to Tidy!";

  return (
    <section className="home-page">
      <div className="hero-section">
        <h1>{welcomeMessage}</h1>
        <p className="lead">A polished multi-page React To-Do app demonstrating modern web development practices, accessibility, and beautiful design.</p>
      </div>

      <div className="stats-grid">
        <div className="card stat-card" onClick={() => goto('all')} role="button" tabIndex={0}>
          <div className="stat-icon">📊</div>
          <h3 className="stat-title">Total Tasks</h3>
          <p className="big stat-number">{stats.total}</p>
        </div>
        <div className="card stat-card" onClick={() => goto('completed')} role="button" tabIndex={0}>
          <div className="stat-icon">✅</div>
          <h3 className="stat-title">Completed</h3>
          <p className="big stat-number">{stats.done}</p>
        </div>
        <div className="card stat-card" onClick={() => goto('today')} role="button" tabIndex={0}>
          <div className="stat-icon">📅</div>
          <h3 className="stat-title">Due Today</h3>
          <p className="big stat-number">{stats.today}</p>
        </div>
        <div className="card stat-card" onClick={() => goto('overdue')} role="button" tabIndex={0}>
          <div className="stat-icon">⏰</div>
          <h3 className="stat-title">Overdue</h3>
          <p className="big stat-number">{stats.overdue}</p>
        </div>
      </div>

      <div className="recent-tasks card">
        <h3>Recent Tasks</h3>
        {tasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks yet. Create your first task to get started!</p>
          </div>
        ) : (
          <ul className="task-preview-list">
            {tasks.slice(0, 5).map((t) => (
              <li key={t.id} className={`task-preview ${t.done ? 'done' : ''}`}>
                <span className="task-preview-text">{t.text}</span>
                <span className={`task-preview-priority ${t.priority}`}>
                  {t.priority}
                </span>
              </li>
            ))}
          </ul>
        )}
        {tasks.length > 5 && (
          <button className="btn secondary" onClick={() => navigate('/todo')}>
            View All Tasks
          </button>
        )}
      </div>

      <div className="features-grid">
        <div className="card feature-card">
          <h4>📋 Multiple Views</h4>
          <p>Switch between list, calendar, and kanban views to see your tasks your way.</p>
        </div>
        <div className="card feature-card">
          <h4>🏷️ Smart Organization</h4>
          <p>Use priorities, due dates, tags, and notes to keep everything organized.</p>
        </div>
        <div className="card feature-card">
          <h4>🌙 Dark Mode</h4>
          <p>Beautiful dark and light themes that respect your preferences.</p>
        </div>
        <div className="card feature-card">
          <h4>⚡ Keyboard Shortcuts</h4>
          <p>Work faster with quick-add and navigation shortcuts. 
            Ctrl +K to Quick Add Task</p>
        </div>
      </div>
    </section>
  );
}