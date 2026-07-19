const GRID_SIZE = 50;
const COOLDOWN_MS = 1000;

class GameState {
  constructor() {
    this.grid = [];
    this.users = new Map();
    this.leaderboard = [];

    // Initialize the grid (50x50)
    for (let y = 0; y < GRID_SIZE; y++) {
      const row = [];
      for (let x = 0; x < GRID_SIZE; x++) {
        row.push({
          x,
          y,
          color: null,
          ownerId: null,
          timestamp: 0
        });
      }
      this.grid.push(row);
    }
  }

  // Helper to generate a random vibrant color
  getRandomColor() {
    const hue = Math.floor(Math.random() * 360);
    return `hsl(${hue}, 85%, 60%)`;
  }

  addUser(socketId) {
    const color = this.getRandomColor();
    const user = {
      id: socketId,
      color: color,
      lastClaimTime: 0,
      blocksOwned: 0
    };
    this.users.set(socketId, user);
    return user;
  }

  removeUser(socketId) {
    this.users.delete(socketId);
  }

  getUser(socketId) {
    return this.users.get(socketId);
  }

  claimBlock(socketId, x, y) {
    // Bounds check
    if (x < 0 || x >= GRID_SIZE || y < 0 || y >= GRID_SIZE) {
      return { success: false, error: 'out_of_bounds' };
    }

    const now = Date.now();
    const user = this.users.get(socketId);

    if (!user) return { success: false, error: 'user_not_found' };

    // Cooldown check
    if (now - user.lastClaimTime < COOLDOWN_MS) {
      return { success: false, error: 'cooldown', originalBlock: this.grid[y][x] };
    }

    // Update state
    user.lastClaimTime = now;
    
    const block = this.grid[y][x];
    block.color = user.color;
    block.ownerId = socketId;
    block.timestamp = now;

    return { success: true, block };
  }

  updateLeaderboard() {
    // Reset blocks owned
    for (let [id, user] of this.users.entries()) {
      user.blocksOwned = 0;
    }
    
    // Count blocks
    for (let y = 0; y < GRID_SIZE; y++) {
      for (let x = 0; x < GRID_SIZE; x++) {
        const ownerId = this.grid[y][x].ownerId;
        if (ownerId && this.users.has(ownerId)) {
          this.users.get(ownerId).blocksOwned++;
        }
      }
    }

    // Sort and pick top 10
    this.leaderboard = Array.from(this.users.values())
      .sort((a, b) => b.blocksOwned - a.blocksOwned)
      .slice(0, 10)
      .map(u => ({ id: u.id, color: u.color, blocksOwned: u.blocksOwned }));

    return this.leaderboard;
  }
}

module.exports = { GameState, GRID_SIZE, COOLDOWN_MS };
