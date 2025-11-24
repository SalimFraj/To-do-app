import React, { useMemo, useState, useContext } from "react";
import { TodoContext } from "../context/TodoContext";

/**
 * Enhanced Calendar View with proper date handling and task display
 */
export default function CalendarView({ tasks }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const { toggleDone } = useContext(TodoContext);

  const { year, month, weeks, monthName, today } = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const today = new Date();
    
    // Get first day of month and last day of month
    const firstDayOfMonth = new Date(year, month, 1);
    const lastDayOfMonth = new Date(year, month + 1, 0);
    
    // Get the day of the week for the first day (0 = Sunday, 6 = Saturday)
    const firstDayOfWeek = firstDayOfMonth.getDay();
    
    // Get total days in month
    const daysInMonth = lastDayOfMonth.getDate();
    
    // Calculate total weeks to display (5 or 6)
    const totalDays = firstDayOfWeek + daysInMonth;
    const totalWeeks = Math.ceil(totalDays / 7);
    
    // Generate weeks array
    const weeks = [];
    let dayCounter = 1;
    
    for (let week = 0; week < totalWeeks; week++) {
      const days = [];
      
      for (let dayOfWeek = 0; dayOfWeek < 7; dayOfWeek++) {
        const isFirstWeek = week === 0;
        const isDayInMonth = isFirstWeek ? dayOfWeek >= firstDayOfWeek : dayCounter <= daysInMonth;
        
        if (isDayInMonth && dayCounter <= daysInMonth) {
          const date = new Date(year, month, dayCounter);
          days.push({
            date,
            day: dayCounter,
            isCurrentMonth: true,
            isToday: date.toDateString() === today.toDateString(),
            tasks: []
          });
          dayCounter++;
        } else {
          // Add empty day (from previous or next month)
          let date;
          if (isFirstWeek && dayOfWeek < firstDayOfWeek) {
            // Days from previous month
            const prevMonth = month === 0 ? 11 : month - 1;
            const prevYear = month === 0 ? year - 1 : year;
            const daysInPrevMonth = new Date(prevYear, month, 0).getDate();
            const day = daysInPrevMonth - firstDayOfWeek + dayOfWeek + 1;
            date = new Date(prevYear, prevMonth, day);
          } else {
            // Days from next month
            const nextMonth = month === 11 ? 0 : month + 1;
            const nextYear = month === 11 ? year + 1 : year;
            const day = dayCounter - daysInMonth;
            date = new Date(nextYear, nextMonth, day);
          }
          
          days.push({
            date,
            day: date.getDate(),
            isCurrentMonth: false,
            isToday: false,
            tasks: []
          });
        }
      }
      
      weeks.push(days);
    }
    
    const monthName = currentDate.toLocaleString('default', { 
      month: 'long',
      year: 'numeric'
    });
    
    return { year, month, weeks, monthName, today };
  }, [currentDate]);

  // Group tasks by date
  const tasksByDate = useMemo(() => {
    const map = {};
    tasks.forEach(task => {
      if (!task.dueDate) return;
      
      try {
        const taskDate = new Date(task.dueDate);
        // Normalize to YYYY-MM-DD for consistent key
        const dateKey = taskDate.toISOString().split('T')[0];
        
        if (!map[dateKey]) {
          map[dateKey] = [];
        }
        map[dateKey].push(task);
      } catch (error) {
        console.warn('Invalid dueDate for task:', task);
      }
    });
    return map;
  }, [tasks]);

  // Assign tasks to calendar days
  const calendarWeeksWithTasks = useMemo(() => {
    return weeks.map(week =>
      week.map(day => {
        const dateKey = day.date.toISOString().split('T')[0];
        return {
          ...day,
          tasks: tasksByDate[dateKey] || []
        };
      })
    );
  }, [weeks, tasksByDate]);

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <div className="calendar-controls">
          <button 
            className="btn icon-btn" 
            onClick={() => navigateMonth('prev')}
            aria-label="Previous month"
          >
            ‹
          </button>
          
          <div className="calendar-title">
            <h2>{monthName}</h2>
            <button 
              className="btn today-btn" 
              onClick={goToToday}
            >
              Today
            </button>
          </div>
          
          <button 
            className="btn icon-btn" 
            onClick={() => navigateMonth('next')}
            aria-label="Next month"
          >
            ›
          </button>
        </div>
      </div>

      <div className="calendar-grid">
        {/* Weekday headers */}
        <div className="calendar-weekdays">
          {weekdays.map(day => (
            <div key={day} className="weekday-header">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar days */}
        {calendarWeeksWithTasks.map((week, weekIndex) => (
          <div key={weekIndex} className="calendar-week">
            {week.map((day, dayIndex) => {
              const dateKey = day.date.toISOString().split('T')[0];
              const isCurrentMonth = day.isCurrentMonth;
              const isToday = day.isToday;
              
              return (
                <div
                  key={`${weekIndex}-${dayIndex}`}
                  className={`calendar-day ${
                    !isCurrentMonth ? 'other-month' : ''
                  } ${isToday ? 'today' : ''} ${
                    day.tasks.length > 0 ? 'has-tasks' : ''
                  }`}
                >
                  <div className="day-header">
                    <span className="day-number">{day.day}</span>
                    {isToday && <span className="today-indicator">Today</span>}
                  </div>
                  
                  <div className="day-tasks">
                    {day.tasks.slice(0, 3).map(task => (
                      <div
                        key={task.id}
                        className={`calendar-task priority-${task.priority} ${
                          task.done ? 'completed' : ''
                        }`}
                        onClick={() => toggleDone(task.id)}
                        title={`${task.text} - Click to ${task.done ? 'undo' : 'complete'}`}
                      >
                        <span className="task-checkbox">
                          {task.done ? '✓' : '○'}
                        </span>
                        <span className="task-text">{task.text}</span>
                      </div>
                    ))}
                    {day.tasks.length > 3 && (
                      <div className="more-tasks">
                        +{day.tasks.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Calendar Legend */}
      <div className="calendar-legend">
        <div className="legend-item">
          <div className="legend-color today"></div>
          <span>Today</span>
        </div>
        <div className="legend-item">
          <div className="legend-color priority-high"></div>
          <span>High Priority</span>
        </div>
        <div className="legend-item">
          <div className="legend-color priority-medium"></div>
          <span>Medium Priority</span>
        </div>
        <div className="legend-item">
          <div className="legend-color priority-low"></div>
          <span>Low Priority</span>
        </div>
      </div>
    </div>
  );
}