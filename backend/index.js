
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const Database = require('better-sqlite3');
const db = new Database('tasks.db');

const app = express();
app.use(cors());
app.use(bodyParser.json());

db.prepare(`CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  priority TEXT CHECK(priority IN ('Low','Medium','High')) DEFAULT 'Medium',
  status TEXT CHECK(status IN ('Todo','In Progress','Done')) DEFAULT 'Todo',
  due_date TEXT,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
)`).run();

app.post('/tasks', (req, res) => {
  const { title, description, priority, status, due_date } = req.body;
  if (!title) return res.status(400).json({ success: false, error: 'Title required' });
  const stmt = db.prepare('INSERT INTO tasks (title, description, priority, status, due_date) VALUES (?, ?, ?, ?, ?)');
  const info = stmt.run(title, description || '', priority || 'Medium', status || 'Todo', due_date || null);
  const task = db.prepare('SELECT * FROM tasks WHERE id=?').get(info.lastInsertRowid);
  res.status(201).json({ success: true, data: task });
});

app.get('/tasks', (req, res) => {
  const { status, priority, sort } = req.query;
  let query = 'SELECT * FROM tasks WHERE 1=1';
  const params = [];
  if (status) { query += ' AND status=?'; params.push(status); }
  if (priority) { query += ' AND priority=?'; params.push(priority); }
  if (sort === 'due_desc') query += ' ORDER BY due_date DESC';
  else query += ' ORDER BY due_date ASC';
  const tasks = db.prepare(query).all(...params);
  res.json({ success: true, data: tasks });
});

app.patch('/tasks/:id', (req, res) => {
  const id = req.params.id;
  const fields = ['title','description','priority','status','due_date'];
  const updates = [];
  const params = [];
  for (const key of fields) {
    if (req.body[key] !== undefined) {
      updates.push(`${key}=?`);
      params.push(req.body[key]);
    }
  }
  if (!updates.length) return res.status(400).json({ success:false, error:'No fields to update' });
  params.push(id);
  const stmt = db.prepare(`UPDATE tasks SET ${updates.join(', ')}, updated_at=datetime('now') WHERE id=?`);
  const info = stmt.run(...params);
  if (info.changes === 0) return res.status(404).json({ success:false, error:'Task not found' });
  const task = db.prepare('SELECT * FROM tasks WHERE id=?').get(id);
  res.json({ success:true, data:task });
});

app.get('/insights', (req, res) => {
  const total = db.prepare('SELECT COUNT(*) as c FROM tasks').get().c;
  const byPriority = db.prepare('SELECT priority, COUNT(*) as c FROM tasks GROUP BY priority').all();
  const byStatus = db.prepare('SELECT status, COUNT(*) as c FROM tasks GROUP BY status').all();
  const dueSoon = db.prepare(`SELECT COUNT(*) as c FROM tasks WHERE due_date IS NOT NULL AND date(due_date)<=date('now','+3 days') AND status!='Done'`).get().c;
  const busiest = db.prepare('SELECT due_date, COUNT(*) as c FROM tasks WHERE due_date IS NOT NULL GROUP BY due_date ORDER BY c DESC LIMIT 1').get();
  let mostPriority = 'Medium'; let maxCount = 0;
  for (const p of byPriority) { if (p.c > maxCount) { mostPriority = p.priority; maxCount = p.c; } }
  let summary = `You have ${total} tasks`;
  if (total) summary += ` — most are ${mostPriority} priority`;
  if (dueSoon) summary += ` and ${dueSoon} due within 3 days.`;
  res.json({ success:true, data:{ total_tasks: total, byPriority, byStatus, dueSoon, busiestDay: busiest?.due_date || null, summary_text: summary } });
});

app.listen(4000, () => console.log('Backend running on port 4000'));
