import React, { useState, useContext, useRef } from "react";
import { TodoContext } from "../context/TodoContext";
import { NotificationContext } from "../context/NotificationContext";

export default function TaskInput({ defaultText = "", onCancel, autoFocus = false }) {
  const { addTask } = useContext(TodoContext);
  const { addNotification } = useContext(NotificationContext);
  const [text, setText] = useState(defaultText);
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [notes, setNotes] = useState("");
  const [tags, setTags] = useState([]);
  const [currentTag, setCurrentTag] = useState("");
  const inputRef = useRef();

  React.useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  function reset() {
    setText("");
    setPriority("medium");
    setDueDate("");
    setNotes("");
    setTags([]);
    setCurrentTag("");
  }

  function addTag() {
    if (currentTag.trim() && !tags.includes(currentTag.trim())) {
      setTags(prev => [...prev, currentTag.trim()]);
      setCurrentTag("");
    }
  }

  function removeTag(tagToRemove) {
    setTags(prev => prev.filter(tag => tag !== tagToRemove));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    
    addTask({ 
      text: text.trim(), 
      priority, 
      dueDate: dueDate || null,
      notes: notes.trim(),
      tags
    });
    
    addNotification({
      title: 'Task added',
      message: `"${text.trim()}" was created successfully`,
      type: 'success'
    });
    
    reset();
    if (onCancel) onCancel();
  }

  return (
    <form className="task-input card elevated" onSubmit={handleSubmit} aria-label="Add task">
      <div className="task-input-main">
        <input
          ref={inputRef}
          className="task-text-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="Task description"
          required
        />
        
        <div className="task-input-options">
          <div className="option-group">
            <label>Priority</label>
            <select 
              value={priority} 
              onChange={(e) => setPriority(e.target.value)} 
              aria-label="Priority"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="option-group">
            <label>Due Date</label>
            <input 
              type="date" 
              value={dueDate} 
              onChange={(e) => setDueDate(e.target.value)} 
              aria-label="Due date" 
            />
          </div>
        </div>

        <div className="option-group">
          <label>Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Additional notes..."
            rows="2"
            aria-label="Task notes"
          />
        </div>

        <div className="option-group">
          <label>Tags</label>
          <div className="tags-input">
            <input
              value={currentTag}
              onChange={(e) => setCurrentTag(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
              placeholder="Add tags..."
              aria-label="Add tag"
            />
            <button type="button" onClick={addTag} className="btn small">Add</button>
          </div>
          <div className="tags-list">
            {tags.map(tag => (
              <span key={tag} className="tag">
                {tag}
                <button 
                  type="button" 
                  onClick={() => removeTag(tag)}
                  aria-label={`Remove tag ${tag}`}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="task-input-actions">
        <button className="btn primary" type="submit">Add Task</button>
        {onCancel && (
          <button type="button" className="btn secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}