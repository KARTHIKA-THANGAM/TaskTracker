
import React, { useState } from 'react';
import './TaskForm.css';

export default function TaskForm({ onCreated }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [due_date, setDueDate] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:4000/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, priority, due_date })
    });
    setTitle('');
    setPriority('Medium');
    setDueDate('');
    onCreated();
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title" required />
      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <input type="date" value={due_date} onChange={e => setDueDate(e.target.value)} />
      <button type="submit">Add</button>
    </form>
  );
}
