# 📚 BookVault

A modern full-stack book collection manager built with **Express + Mongoose + MongoDB** (REST API) and **React + Vite + Tailwind CSS** (Frontend).

## Tech Stack

- **Backend**: Node.js, Express, Mongoose, MongoDB
- **Frontend**: React, Vite, Tailwind CSS v4
- **API**: RESTful with full CRUD + search/filter/sort

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB running locally (or MongoDB Atlas)

### 1. Install Dependencies

```bash
# Server
cd server && npm install

# Client
cd client && npm install
```

### 2. Configure Environment

Edit `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bookvault
```

### 3. Seed Database (Optional)

```bash
cd server && node seed.js
```

### 4. Run Development Servers

```bash
# Terminal 1 — Backend
cd server && npm run dev

# Terminal 2 — Frontend
cd client && npm run dev
```

- **API**: http://localhost:5000/api/books
- **Frontend**: http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | Get all books (supports `?search`, `?genre`, `?sort`) |
| GET | `/api/books/:id` | Get single book |
| POST | `/api/books` | Create a book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |
| PATCH | `/api/books/:id/toggle-read` | Toggle read status |
| GET | `/api/books/stats` | Get collection statistics |
| GET | `/api/health` | Health check |
