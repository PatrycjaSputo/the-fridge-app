# The Fridge

Web app for tracking food in your fridge, shopping lists and usage history.
Student project, work in progress.

## Features
- Sign up / sign in (JWT, bcrypt-hashed passwords)
- Manage food items and their amounts
- Shopping lists with checkable items
- History of changes and user settings

## Tech stack
React (Vite) · Node.js · Express · MongoDB (Mongoose) · Docker Compose

## Run locally
1. `cp .env.example .env` and set `JWT_PRIVATE_KEY` to any long random string
2. `docker compose up --build`
3. Frontend: http://localhost:5180, API: http://localhost:3000

## API
- `POST /api/auth/register`, `POST /api/auth/login`
- `GET/POST /api/food`, `PUT /api/food/:id`
- `GET/POST /api/lists`, `POST /api/lists/:id/items`
- `GET/POST /api/history`
- `GET/PUT /api/user/settings`

## Plans
- Unit and integration tests for the API
- Input validation and better error handling
- Migrate the backend to TypeScript
- CI pipeline (lint + tests)
