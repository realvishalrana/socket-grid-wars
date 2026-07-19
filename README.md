# GridWars

GridWars is a real-time multiplayer shared grid application. Think of it like a shared canvas or map made up of 2,500 blocks. Anyone who connects to the application can instantly claim blocks and watch as others do the same in real-time.

![GridWars Screenshot](./demo.png)

🎥 **[Watch the Demo Video on YouTube](https://youtu.be/oR5r9YGJ7O8)**

🚀 [Play it Live Here](https://socket-grid-wars.vercel.app)
## Features

- **Real-Time Sync:** Powered by WebSockets to ensure that when a block is captured, all users see it instantly.
- **Optimistic UI Updates:** The frontend predicts successful block captures for a lag-free experience, resolving conflicts smoothly in the background.
- **Cooldown Mechanic:** A 1-second energy cooldown prevents users from spamming the grid.
- **Leaderboard:** A live top-10 leaderboard tracks the players who own the most territory.
- **Premium UI:** Features dark mode aesthetics, glassmorphism, and smooth micro-animations.

## Tech Stack

- **Frontend (`/client`):** React, Vite, Tailwind CSS v4, Socket.io-client
- **Backend (`/server`):** Node.js, Express, Socket.io

## Quick Start

To run the full application locally, you will need to start both the server and the client in separate terminal windows.

### 1. Start the Backend

Open a terminal and run:

```bash
cd server
npm install
npm run dev
# or if you don't have a dev script: npx nodemon server.js
```

The server will start on `http://localhost:3001`.

### 2. Start the Frontend

Open a second terminal and run:

```bash
cd client
npm install
npm run dev
```

The frontend will start on `http://localhost:5173` (or whichever port Vite assigns). Open this URL in multiple browser windows to test the real-time multiplayer functionality!

## Project Structure

- `/client` - The React frontend application.
- `/server` - The Node.js WebSocket backend.
