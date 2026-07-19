const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const { GameState } = require('./game');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // allow all in dev
    methods: ["GET", "POST"]
  }
});

const PORT = 3001;
const game = new GameState();

// Run leaderboard update every 2 seconds
setInterval(() => {
  const leaderboard = game.updateLeaderboard();
  io.emit('leaderboard_updated', leaderboard);
}, 2000);

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);
  
  // Create user
  const user = game.addUser(socket.id);

  // Send initial state to the newly connected client
  socket.emit('init_state', {
    grid: game.grid,
    me: { id: user.id, color: user.color },
    leaderboard: game.leaderboard
  });

  // Handle block claim
  socket.on('claim_block', (data) => {
    const { x, y } = data;
    const result = game.claimBlock(socket.id, x, y);

    if (result.success) {
      // Broadcast update to all clients
      io.emit('block_updated', result.block);
    } else if (result.error === 'cooldown') {
      // Reject claim, send back original block to correct optimistic UI
      socket.emit('sync_block', result.originalBlock);
    }
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
    game.removeUser(socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
