# Task Manager - Full Stack Technical Assignment

Small Task Manager application with a Node.js backend and a browser-based frontend.

## Objective Covered

This implementation includes all core requirements:

- List tasks
- Add a new task
- Mark a task as completed
- Delete a task
- Show loading and error states
- Expose REST endpoints with validation
- Return consistent JSON responses

## Tech Stack

- Frontend: HTML, CSS, Vanilla JavaScript
- Backend: Node.js, Express
- Storage: File-based JSON in data/tasks.json

## Project Structure

- public/index.html: Main UI
- public/styles.css: Basic styling
- public/app.js: Frontend logic and API integration
- server/index.js: Express server and route handlers
- server/taskStore.js: Task persistence layer
- data/tasks.json: Stored tasks

## Data Model

Task fields:

- id: unique identifier
- title: task title
- completed: boolean status
- createdAt: ISO timestamp

## API Endpoints

- GET /tasks
- POST /tasks
- PATCH /tasks/:id
- DELETE /tasks/:id

### Request Examples

Create task:

POST /tasks

{
  "title": "Buy groceries"
}

Update task completion:

PATCH /tasks/:id

{
  "completed": true
}

### Response Format

All endpoints use one consistent response envelope.

Success:

{
  "success": true,
  "data": {},
  "error": null
}

Error:

{
  "success": false,
  "data": null,
  "error": {
    "message": "Validation or server error details"
  }
}

## Validation Rules

- POST /tasks: title must be a non-empty string
- PATCH /tasks/:id: completed must be a boolean
- PATCH and DELETE return 404 if the task id does not exist

## Setup and Run

Prerequisite:

- Node.js 18+

Install dependencies:

npm install

Start the server:

npm start

Application URL:

http://localhost:3000

The frontend is served by the same backend server, and uses that origin for API calls.

## Assumptions and Trade-offs

- Scope intentionally kept small to match a 1-2 hour assignment window.
- Chose file-based persistence instead of a database to minimize setup and keep focus on core full stack behavior.
- Did not include bonus items (filters, title editing, tests, Docker) to keep core requirements complete and clean.

## Manual Test Checklist

- App loads and fetches task list
- Add task with valid title
- Try adding empty title and verify validation feedback
- Toggle completed status
- Delete task
- Stop backend and verify frontend shows a backend connection error
