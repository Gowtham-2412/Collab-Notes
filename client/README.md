# Client - Real Time Notes

Frontend app for the Real Time Notes project, built with React, Vite, Tailwind CSS, Axios, and Socket.IO client.

## Features

- Login and register pages
- Auth state with localStorage
- Notes dashboard
- Create and join note rooms
- Realtime note editor sync

## Stack

- React 19
- Vite 7
- Tailwind CSS
- React Router DOM
- Axios
- Socket.IO Client

## Setup

```bash
npm install
```

## Run in Development

```bash
npm run dev
```

Frontend URL: `http://localhost:5173`

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Backend Requirement

This frontend expects the backend API/server to run at:

`http://localhost:4000`

It uses these routes:

- `/api/auth/*`
- `/api/notes/*`

## Environment Note

If you later move API URLs to env variables, use a `VITE_` prefix (for example: `VITE_API_URL`).
