# Expense Tracker
A full stack app to record personal expenses and see where the money goes.

## Features
Signup, login, logout; add, edit, delete own expenses; totals, highest and recent expenses; category pie chart; responsive layout. Amounts are in INR (change `frontend/src/components/format.js`).

## Stack
React, Vite, React Router, Recharts, Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs.

## Structure
    backend/   models/ routes/ middleware/ server.js test.js .env.example
    frontend/  src/{components,pages,services,context} index.html vite.config.js
    setup.bat  README.md  .gitignore

## Prerequisites
Node.js 18+ with npm, and MongoDB Community Server (or a MongoDB Atlas URI).

## Install (Windows CMD, from the project folder)
    setup.bat

## Environment (`backend\.env`)
`PORT` (default 5000; also update `vite.config.js` if changed), `MONGO_URI`, `JWT_SECRET` (setup.bat generates one). To do it by hand: `copy backend\.env.example backend\.env` and fill in a long random secret.

## Run
Start MongoDB (run CMD as administrator): `net start MongoDB`

Backend:

    cd backend
    npm start

Frontend, in a second CMD window:

    cd frontend
    npm run dev

Open http://localhost:5173

## API
Expense routes need `Authorization: Bearer <token>`.

| Method and path | Body | Result |
|---|---|---|
| POST /api/auth/signup | name, email, password, confirmPassword | 201, 400, 409 |
| POST /api/auth/login | email, password | token; 400, 401 |
| GET /api/expenses | | own expenses, newest first |
| POST /api/expenses | category, amount, comments? | 201, 400 |
| PUT /api/expenses/:id | category, amount, comments? | 200, 400, 404 |
| DELETE /api/expenses/:id | | 200, 404 |
| GET /api/expenses/summary | | total, count, highest, recent, byCategory |

## Authentication workflow
Passwords are hashed with bcrypt. Login returns a JWT valid for 1 day, kept in localStorage and sent as a Bearer header. A 401 or Log out clears it. localStorage is simple but readable by injected scripts; use HttpOnly cookies in production.

## Expense workflow
The form creates or updates a record, delete asks for confirmation, and the dashboard reloads after each change. Every query filters by the logged-in user.

## Testing
With the backend running, in another window: `cd backend` then `npm test`. It leaves two test users in the database, so use a development database.

Manual checks: log out and open `/` (should show login); add, edit, delete and watch the chart; narrow the browser to phone width; check the browser console.
