# Task Manager Assignment

Small full stack Task Manager application built for the technical assignment.

## Stack

- Frontend: Vanilla HTML, CSS, JavaScript
- Backend: Node.js + Express
- Storage: File-based JSON (`data/tasks.json`)

## Features Implemented

### Frontend

- Display list of tasks
- Add new task via form
- Mark task as completed (checkbox)
- Delete task
- Loading state while fetching tasks
- Error state for fetch/create/update/delete failures

### Backend

- REST API endpoints:
  - `GET /tasks`
  - `POST /tasks`
  - `PATCH /tasks/:id`
  - `DELETE /tasks/:id`
- Basic request validation:
  - `title` required for create
  - `completed` must be boolean for update
- Clear JSON response structure:
  - Success: `{ success: true, data: ... }`
  - Error: `{ success: false, error: "..." }`
- Clean separation of API routing and file storage logic

## Setup

### Prerequisites

- Node.js 18+ (or newer LTS)

### Install

```bash
npm install
```

### Run

```bash
npm start
```

Server starts on:

- `http://localhost:3000`

Open this URL in your browser.

## Notes / Trade-offs

- Kept implementation intentionally small for a 1-2 hour assignment scope.
- Used file-based persistence (`tasks.json`) to keep setup simple and avoid database overhead.
- Included only core requirements, without optional bonus features.
- IDs are generated with timestamp + random suffix, sufficient for assignment use.
