# Real Time Notes

A full-stack collaborative notes app built with React, Node.js, Express, MongoDB, and Socket.IO.

Users can register/login, create notes, join shared notes, and edit note content in real time.

## Tech Stack

- Frontend: React + Vite + Tailwind CSS + Axios
- Backend: Node.js + Express + MongoDB (Mongoose)
- Realtime: Socket.IO
- Auth: JWT + bcryptjs

## Features

- User registration and login
- JWT-protected API routes
- Create, read, update, and delete notes
- Join notes as a collaborator
- Realtime note content sync across clients

## Project Structure

```text
Real time notes/
  client/   # React frontend
  server/   # Express + MongoDB + Socket.IO backend
```

## Prerequisites

- Node.js (v18+ recommended)
- npm
- MongoDB Atlas URI (or local MongoDB connection string)

## Environment Variables

Create `server/.env` with:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
```

## Installation

Install dependencies for both apps:

```bash
cd server
npm install

cd ../client
npm install
```

## Run Locally

Start backend:

```bash
cd server
npm start
```

Start frontend (new terminal):

```bash
cd client
npm run dev
```

Open the app at:

`http://localhost:5173`

Backend runs at:

`http://localhost:4000`

## API Endpoints

Base URL: `http://localhost:4000`

Auth:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (protected)

Notes (all protected):

- `POST /api/notes`
- `GET /api/notes`
- `GET /api/notes/:id`
- `PUT /api/notes/:id`
- `DELETE /api/notes/:id`
- `POST /api/notes/:id/join`

## Realtime Events (Socket.IO)

- `join-note` with `noteId`
- `send-changes` with `{ noteId, content }`
- `receive-changes` with updated note content

## GitHub Push (Quick Steps)

```bash
git add .
git commit -m "Add project README"
git push
```
