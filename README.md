# Secure Connect – Communication Platform

A secure communication platform developed as part of **Web Development – Assignment 4**. The project demonstrates user authentication, authorization, protected APIs, secure note management, role-based access control, event-driven programming, and real-time communication.

## Project Overview

Secure Connect is a backend-focused web application built using Node.js, Express.js, MongoDB, JWT, and Socket.IO.

It provides user registration and login, password hashing, JWT-based authentication, protected note management, role-based access control, and real-time chat functionality.

## Features

- **User Authentication:** User registration and login.
- **Password Security:** Password hashing using bcrypt.
- **JWT Authentication:** Token-based authentication for protected routes.
- **Protected APIs:** Secure access to personal notes.
- **CRUD Operations:** Create, read, update, and delete notes.
- **Role-Based Access Control (RBAC):** Restricts admin routes based on user roles.
- **EventEmitter:** Triggers login events.
- **Real-Time Chat:** Instant messaging using Socket.IO and chat rooms.
- **MongoDB Integration:** Stores users and notes.

## Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modelling |
| JWT | Authentication |
| bcrypt | Password hashing |
| Socket.IO | Real-time communication |
| dotenv | Environment configuration |

## 📁 Project Structure

```text
Secure-Connect/
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│   ├── User.js
│   └── Note.js
│
├── routes/
│   ├── authRoutes.js
│   ├── noteRoutes.js
│   └── adminRoutes.js
│
├── screenshots/
│   ├── 01 Homepage running successfully.png
│   ├── 02 signup.png
│   ├── 03 login.png
│   ├── 04 notes without token.png
│   ├── 05 notes with token.png
│   ├── 06 create note.png
│   ├── 07 read notes.png
│   ├── 08 RBAC.png
│   ├── 09_event_emitter.png
│   └── 10 real time chat.png
│
├── .env
├── .gitignore
├── chat.html
├── events.js
├── package.json
├── package-lock.json
└── server.js
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/sreeparvati01/Lab-4_Assignment_Secure_Connect_Communication_Platform.git
```

### 2. Open the project folder

```bash
cd Lab-4_Assignment_Secure_Connect_Communication_Platform
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/SecureConnect
JWT_SECRET=your_private_secret_key
```

Use your own private JWT secret. Do not upload `.env` to GitHub.

### 5. Start the server

```bash
npx nodemon server.js
```

The server runs at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/notes` | Create a note |
| GET | `/api/notes` | Get user's notes |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |
| GET | `/api/admin/dashboard` | Admin-only dashboard |

**Authentication:** Notes and admin endpoints require a valid JWT Bearer token. Signup and login do not require a token.

##  Real-Time Chat

Open the chat interface at:

`http://localhost:5000/chat`

The application uses Socket.IO to enable real-time messaging between users in chat rooms.

## 📸 Screenshots

The `screenshots/` folder contains evidence of:
- Server running successfully
- User signup and login
- JWT authentication
- Protected notes APIs
- Note creation and retrieval
- Role-based access control
- EventEmitter login events
- Real-time chat

## Concepts Covered

Authentication, Authorization, JWT, bcrypt, Protected Routes, CRUD Operations, RBAC, dotenv, MongoDB, Mongoose, EventEmitter, WebSockets, Socket.IO, and Real-Time Communication.

## Author

**Sree Parvati**

B.Tech – Computer Science and Engineering (AI & ML)

**Assignment:** Web Development – Assignment 4

