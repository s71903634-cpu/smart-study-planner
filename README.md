# Smart Study Planner

A MERN app where students plan study sessions, see reminders and track daily progress.

## Features
Register, login, logout; add, view, edit, delete sessions; mark Completed or Pending; Due Now and Overdue labels; daily summary; protected pages.

## Technologies
MongoDB, Mongoose, Express, React, React Router, Node.js, bcrypt, JWT, Vite.

## Setup
1. `cd server`, `npm install`, copy `.env.example` to `.env`, fill it, `npm start`
2. `cd client`, `npm install`, copy `.env.example` to `.env`, `npm run dev`

## Environment variables
Server: PORT, MONGO_URI, JWT_SECRET, CLIENT_URL. Client: VITE_API_URL.

## API endpoints
| Method | Endpoint | Login needed |
|---|---|---|
| POST | /api/auth/register | No |
| POST | /api/auth/login | No |
| GET, POST | /api/sessions | Yes |
| GET, PUT, DELETE | /api/sessions/:id | Yes |

## Test login
Email: (register a test account and write it here)
Password:

## Live link

## Screenshots
Login, Dashboard, Add Session, Progress summary

## AI prompts used
| Prompt | What I changed or corrected |
|---|---|
| Build a Smart Study Planner using MERN from this requirement document | |
| | |
| | |
