import React, { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export default function KanbanView({ tasks }) {
  const { toggleDone, editTask } = useContext(TodoContext);

  const columns = {
    todo: tasks.filter(t => !t.done && !t.dueDate),
    scheduled: tasks.filter(t => !t.done && t.dueDate),
    completed: tasks.filter(t => t.done)
  };

  return (
    <div className="kanban-view">
      <div className="kanban-column">
        <h3>To Do ({columns.todo.length})</h3>
        <div className="kanban-cards">
          {columns.todo.map(task => (
            <KanbanCard key={task.id} task={task} />
          ))}
        </div>
      </div>
      
      <div className="kanban-column">
        <h3>Scheduled ({columns.scheduled.length})</h3>
        <div className="kanban-cards">
          {columns.scheduled.map(task => (
            <KanbanCard key={task.id} task={task} />
          ))}
        </div>
      </div>
      
      <div className="kanban-column">
        <h3>Completed ({columns.completed.length})</h3>
        <div className="kanban-cards">
          {columns.completed.map(task => (
            <KanbanCard key={task.id} task={task} />
          ))}
        </div>
      </div>
    </div>
  );
}

function KanbanCard({ task }) {
  const { toggleDone } = useContext(TodoContext);

  return (
    <div className="kanban-card" draggable>
      <div className="kanban-card-header">
        <span className={`priority-dot ${task.priority}`}></span>
        <button 
          onClick={() => toggleDone(task.id)}
          className={`kanban-checkbox ${task.done ? 'checked' : ''}`}
        >
          {task.done ? '✓' : ''}
        </button>
      </div>
      <div className="kanban-card-content">
        <p>{task.text}</p>
        {task.dueDate && (
          <small>{new Date(task.dueDate).toLocaleDateString()}</small>
        )}
      </div>
    </div>
  );
}