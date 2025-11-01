
# Task Tracker with Smart Insights (React + Node.js + SQLite)

## Overview
A simple full-stack task tracker built using React (Create React App) for the frontend and Node.js (Express + SQLite) for the backend.

## How to Run

### Backend
1. Open a terminal in `backend`.
2. Run:
   ```bash
   npm install
   npm run migrate
   npm start
   ```
3. Backend runs on http://localhost:4000

### Frontend
1. Open another terminal in `frontend`.
2. Run:
   ```bash
   npm install
   npm start
   ```
3. Frontend runs on http://localhost:3000

## API Endpoints
- `POST /tasks`
- `GET /tasks`
- `PATCH /tasks/:id`
- `GET /insights`
