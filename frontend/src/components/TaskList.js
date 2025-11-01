
import React from 'react';
import './TaskList.css';

export default function TaskList({ tasks, onUpdated }) {
  const updateTask = async (id, changes) => {
    await fetch('http://localhost:4000/tasks/' + id, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(changes)
    });
    onUpdated();
  };
  return (
    <div className="task-list">
      {tasks.map(t => (
        <div className="task-item" key={t.id}>
          <div><strong>{t.title}</strong> ({t.priority})</div>
          <div>Due: {t.due_date || 'N/A'} | Status: {t.status}</div>
          <div>
            <button onClick={() => updateTask(t.id, { status: 'Done' })}>Mark Done</button>
          </div>
        </div>
      ))}
    </div>
  );
}
