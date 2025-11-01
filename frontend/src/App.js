
import React, { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import InsightsPanel from './components/InsightsPanel';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [insights, setInsights] = useState(null);

  const fetchTasks = async () => {
    const res = await fetch('http://localhost:4000/tasks');
    const data = await res.json();
    setTasks(data.data);
  };

  const fetchInsights = async () => {
    const res = await fetch('http://localhost:4000/insights');
    const data = await res.json();
    setInsights(data.data);
  };

  useEffect(() => { fetchTasks(); fetchInsights(); }, []);

  return (
    <div className="App">
      <h1>Task Tracker</h1>
      <TaskForm onCreated={() => { fetchTasks(); fetchInsights(); }} />
      <TaskList tasks={tasks} onUpdated={() => { fetchTasks(); fetchInsights(); }} />
      <InsightsPanel insights={insights} />
    </div>
  );
}
export default App;
