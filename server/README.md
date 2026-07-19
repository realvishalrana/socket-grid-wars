# GridWars - Server

This is the backend portion of the GridWars real-time multiplayer application. It is a lightweight WebSocket server built with **Node.js**, **Express**, and **Socket.io**.

## Tech Stack
- Node.js
- Express
- Socket.io

## Architecture
- **In-Memory Store:** The 50x50 grid state, connected users, and leaderboard are all stored in Node.js memory. This ensures sub-millisecond read and write speeds, which are critical for resolving conflicts in a fast-paced multiplayer environment.
- **Conflict Resolution:** If two users click the same block simultaneously, the server processes them sequentially. The first request claims the block, and the second request is rejected. The server then emits a `sync_block` event to the rejected client to correct their optimistic UI.
- **Cooldown Enforcement:** The server tracks the `lastClaimTime` for every socket connection to strictly enforce the 1-second cooldown rule.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npx nodemon server.js
   ```
   *(Or just `node server.js` for production).*

The server will listen for WebSocket connections on port `3001`.
