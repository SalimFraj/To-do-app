import React, { useContext, useMemo, useState } from "react";
import { TodoContext } from "../context/TodoContext";
import { NotificationContext } from "../context/NotificationContext";
import CalendarView from "./CalendarView";
import KanbanView from "./KanbanView";

function formatDate(dateStr) {
  if (!dateStr) return "";
  try { 
    return new Date(dateStr).toLocaleDateString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    }); 
  } catch { return dateStr; }
}

function isOverdue(dueDate) {
  if (!dueDate) return false;
  return new Date(dueDate) < new Date() && !isToday(dueDate);
}

function isToday(dateStr) {
  const today = new Date().toDateString();
  return new Date(dateStr).toDateString() === today;
}

export default function TaskList({ initialFilter = "all", search = "" }) {
  const { tasks, removeTask, toggleDone, editTask, clearCompleted, viewMode, setViewMode } = useContext(TodoContext);
  const { addNotification } = useContext(NotificationContext);
  const [filter, setFilter] = useState(initialFilter);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editPriority, setEditPriority] = useState("low");
  const [editDueDate, setEditDueDate] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [sortBy, setSortBy] = useState("priority");

  const filtered = useMemo(() => {
    let list = tasks.slice();
    
    // Search filter
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((t) => 
        t.text.toLowerCase().includes(q) || 
        (t.notes || "").toLowerCase().includes(q) ||
        (t.tags || []).some(tag => tag.toLowerCase().includes(q))
      );
    }
    
    // Status filter
    if (filter === "active") list = list.filter((t) => !t.done);
    if (filter === "completed") list = list.filter((t) => t.done);
    if (filter === "upcoming") list = list.filter((t) => t.dueDate && new Date(t.dueDate) > new Date());
    if (filter === "today") list = list.filter((t) => t.dueDate && isToday(t.dueDate));
    if (filter === "overdue") list = list.filter((t) => isOverdue(t.dueDate));

    // Sorting
    list.sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      
      switch(sortBy) {
        case "priority":
          const pri = { high: 0, medium: 1, low: 2 };
          return pri[a.priority] - pri[b.priority];
        case "dueDate":
          if (!a.dueDate && !b.dueDate) return 0;
          if (!a.dueDate) return 1;
          if (!b.dueDate) return -1;
          return new Date(a.dueDate) - new Date(b.dueDate);
        case "created":
        default:
          return b.createdAt - a.createdAt;
      }
    });
    
    return list;
  }, [tasks, filter, search, sortBy]);

  function startEdit(task) {
    setEditingId(task.id);
    setEditText(task.text);
    setEditPriority(task.priority || "medium");
    setEditDueDate(task.dueDate || "");
    setEditNotes(task.notes || "");
  }

  function saveEdit(id) {
    editTask(id, { 
      text: editText, 
      priority: editPriority, 
      dueDate: editDueDate || null,
      notes: editNotes 
    });
    setEditingId(null);
    addNotification({
      title: 'Task updated',
      message: 'Your changes have been saved',
      type: 'success'
    });
  }

  function handleClearCompleted() {
    if (window.confirm('Are you sure you want to clear all completed tasks?')) {
      const completedCount = tasks.filter(t => t.done).length;
      clearCompleted();
      addNotification({
        title: 'Tasks cleared',
        message: `${completedCount} completed tasks removed`,
        type: 'info'
      });
    }
  }

  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(t => t.done).length,
    active: tasks.filter(t => !t.done).length,
    overdue: tasks.filter(t => isOverdue(t.dueDate)).length
  }), [tasks]);

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📝</div>
        <h3>No tasks yet</h3>
        <p>Add your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="task-list-wrap">
      <div className="task-controls">
        <div className="controls-left">
          <div className="filters">
            <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>
              All ({stats.total})
            </button>
            <button className={filter === "active" ? "active" : ""} onClick={() => setFilter("active")}>
              Active ({stats.active})
            </button>
            <button className={filter === "completed" ? "active" : ""} onClick={() => setFilter("completed")}>
              Completed ({stats.completed})
            </button>
            <button className={filter === "today" ? "active" : ""} onClick={() => setFilter("today")}>
              Today
            </button>
            <button className={filter === "overdue" ? "active" : ""} onClick={() => setFilter("overdue")}>
              Overdue ({stats.overdue})
            </button>
          </div>

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
            <option value="priority">Sort by Priority</option>
            <option value="dueDate">Sort by Due Date</option>
            <option value="created">Sort by Created</option>
          </select>
        </div>

        <div className="controls-right">
          <div className="view-toggle">
            <button 
              onClick={() => setViewMode('list')} 
              className={viewMode === 'list' ? 'active' : ''} 
              title="List view"
            >
              📋
            </button>
            <button 
              onClick={() => setViewMode('calendar')} 
              className={viewMode === 'calendar' ? 'active' : ''} 
              title="Calendar view"
            >
              📅
            </button>
            <button 
              onClick={() => setViewMode('kanban')} 
              className={viewMode === 'kanban' ? 'active' : ''} 
              title="Kanban view"
            >
              🗂️
            </button>
          </div>

          {stats.completed > 0 && (
            <button className="btn small danger" onClick={handleClearCompleted}>
              Clear Completed ({stats.completed})
            </button>
          )}
        </div>
      </div>

      {viewMode === 'calendar' ? (
        <CalendarView tasks={filtered} />
      ) : viewMode === 'kanban' ? (
        <KanbanView tasks={filtered} />
      ) : (
        <div className="task-list-container">
          {filtered.length === 0 ? (
            <div className="empty-filter-state">
              <p>No tasks match your current filters.</p>
            </div>
          ) : (
            <ul className="task-list">
              {filtered.map((task) => (
                <TaskListItem
                  key={task.id}
                  task={task}
                  isEditing={editingId === task.id}
                  editText={editText}
                  editPriority={editPriority}
                  editDueDate={editDueDate}
                  editNotes={editNotes}
                  onTextChange={setEditText}
                  onPriorityChange={setEditPriority}
                  onDueDateChange={setEditDueDate}
                  onNotesChange={setEditNotes}
                  onStartEdit={() => startEdit(task)}
                  onSaveEdit={() => saveEdit(task.id)}
                  onCancelEdit={() => setEditingId(null)}
                  onToggleDone={() => toggleDone(task.id)}
                  onRemove={() => removeTask(task.id)}
                />
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function TaskListItem({
  task,
  isEditing,
  editText,
  editPriority,
  editDueDate,
  editNotes,
  onTextChange,
  onPriorityChange,
  onDueDateChange,
  onNotesChange,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onToggleDone,
  onRemove
}) {
  return (
    <li className={`task-item ${task.done ? "done" : ""} ${isOverdue(task.dueDate) ? "overdue" : ""}`}>
      <div className="task-main">
        <label className="task-checkbox">
          <input 
            type="checkbox" 
            checked={task.done} 
            onChange={onToggleDone}
            aria-label={`Mark ${task.text} as ${task.done ? 'incomplete' : 'complete'}`}
          />
          <span className="checkmark"></span>
        </label>

        <div className="task-content">
          {isEditing ? (
            <div className="edit-form">
              <input 
                value={editText} 
                onChange={(e) => onTextChange(e.target.value)}
                className="edit-title" 
                autoFocus
              />
              <div className="edit-fields">
                <select value={editPriority} onChange={(e) => onPriorityChange(e.target.value)}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
                <input 
                  type="date" 
                  value={editDueDate} 
                  onChange={(e) => onDueDateChange(e.target.value)} 
                />
              </div>
              <textarea
                value={editNotes}
                onChange={(e) => onNotesChange(e.target.value)}
                placeholder="Add notes..."
                rows="3"
              />
            </div>
          ) : (
            <>
              <div className="task-header">
                <span className="task-title">{task.text}</span>
                <span className={`priority-badge ${task.priority}`}>
                  {task.priority}
                </span>
              </div>
              
              {task.notes && (
                <div className="task-notes">{task.notes}</div>
              )}
              
              <div className="task-meta">
                {task.dueDate && (
                  <span className={`due-date ${isOverdue(task.dueDate) ? "overdue" : ""} ${isToday(task.dueDate) ? "today" : ""}`}>
                    {isToday(task.dueDate) ? "Today" : formatDate(task.dueDate)}
                  </span>
                )}
                
                {task.tags && task.tags.length > 0 && (
                  <div className="task-tags">
                    {task.tags.map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="btn small success" onClick={onSaveEdit}>
              Save
            </button>
            <button className="btn small secondary" onClick={onCancelEdit}>
              Cancel
            </button>
          </>
        ) : (
          <>
            <button className="btn small" onClick={onStartEdit} title="Edit task">
              ✏️
            </button>
            <button className="btn small danger" onClick={onRemove} title="Delete task">
              🗑️
            </button>
          </>
        )}
      </div>
    </li>
  );
}
