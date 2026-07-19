# GridWars - Client

This is the frontend portion of the GridWars real-time multiplayer application. It is built using **React** and bundled with **Vite** for blazing fast performance.

## Tech Stack
- React
- Vite
- Tailwind CSS v4
- Socket.io-client

## Architecture
- **Optimistic UI:** When a user clicks a block, the UI immediately updates to show it as captured. It simultaneously verifies this action with the server. If the server rejects the claim (e.g., due to cooldown or conflict), the UI reverts seamlessly.
- **Memoized Grid:** The 50x50 grid (2,500 DOM elements) utilizes `React.memo` heavily to ensure that only the blocks that change state are re-rendered, maintaining 60fps performance even during heavy activity.

## Getting Started

1. Make sure the GridWars server is running on `http://localhost:3001`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the provided local URL (usually `http://localhost:5173`) in your browser.
