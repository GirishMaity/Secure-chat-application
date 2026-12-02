# Chat-Up

Chat-Up is a MERN real-time messaging app upgraded for portfolio presentation. It supports JWT authentication, private chats, group chats, live typing indicators, message notifications, avatar uploads, and Socket.IO powered delivery.

![Chat-Up logo](frontend/public/logo.png)

## Tech Stack

- React 17 and Chakra UI
- Node.js and Express
- MongoDB and Mongoose
- Socket.IO
- JWT authentication and bcrypt password hashing
- Cloudinary image uploads

## What Was Improved

- Replaced hard-coded production API URLs with environment-based frontend config.
- Added local/deployed CORS configuration with `CLIENT_URL`.
- Fixed login null checks, password hashing guard, group removal, duplicate group members, message `chatId` submission, and socket disconnect handling.
- Refreshed the auth and chat UI with responsive panels, clearer conversation states, modern message bubbles, and improved metadata.
- Added health check and production static build serving.
- Added root scripts plus `.env.example` files for smoother setup.

## Getting Started

### 1. Install dependencies

```bash
npm run install:all
```

Or install each app manually:

```bash
cd backend
npm install

cd ../frontend
npm install
```

### 2. Configure environment variables

Copy the examples:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

Backend:

```env
PORT=5000
MONGO_URI=<your-mongodb-uri>
JWT_SECRET=<your-long-random-secret>
CLIENT_URL=http://localhost:3000
```

Frontend:

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_SOCKET_URL=http://localhost:5000
```

For deployment, set `CLIENT_URL` to the deployed frontend URL. If multiple origins are needed, separate them with commas.

### 3. Run locally

```bash
npm run dev
```

Backend: `http://localhost:5000`

Frontend: `http://localhost:3000`

Health check: `http://localhost:5000/api/health`

## Portfolio Feature Ideas

- Read receipts and delivered status.
- Message search inside a selected conversation.
- Online/offline presence and last seen.
- Optimistic sending with retry states.
- Conversation pinning and unread counts.
- Admin controls for group ownership transfer.
- Docker Compose setup with MongoDB for a cleaner demo.
- Tests for auth, chat creation, and message delivery.
