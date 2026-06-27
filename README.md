# ContentSphere

A student-focused content sharing platform built with MongoDB, Node.js, and React.

## Features
- 📝 Write and publish articles
- 🤖 Auto summarization of articles
- 🔍 Similarity detection between articles
- 🔐 User authentication (Register/Login)
- ✏️ Edit and Delete articles
- ☁️ MongoDB Atlas cloud database

## Tech Stack
- **Database:** MongoDB Atlas
- **Backend:** Node.js + Express.js
- **Frontend:** React.js
- **ODM:** Mongoose

## MongoDB Features Used
- Text Indexes for similarity detection
- $text search with relevance scoring ($meta: textScore)
- Unique indexes on slug and email
- Schema validation with Mongoose
- findByIdAndUpdate / findByIdAndDelete for CRUD
- Population for joining user data into articles

## Setup
1. Clone the repo
2. Install backend dependencies: `cd content-sphere && npm install`
3. Install frontend dependencies: `cd frontend && npm install`
4. Add `.env` file with `PORT` and `MONGO_URI`
5. Run backend: `npm start`
6. Run frontend: `npm start`

## Project Structure
```
content-sphere/     ← Backend (main branch)
├── src/
│   ├── models/
│   ├── routes/
│   └── services/

frontend/           ← Frontend (frontend branch)
├── src/
│   ├── pages/
│   └── components/
```
