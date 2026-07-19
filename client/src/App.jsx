import { useEffect, useState, useRef, useCallback } from 'react';
import { io } from 'socket.io-client';
import Block from './components/Block';
import Sidebar from './components/Sidebar';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3001';
const socket = io(SOCKET_URL);
const GRID_SIZE = 50;

function App() {
  const [grid, setGrid] = useState([]);
  const [me, setMe] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [cooldown, setCooldown] = useState(0); // 0 to 1 progress
  
  const lastClaimRef = useRef(0);
  const COOLDOWN_MS = 1000;

  useEffect(() => {
    socket.on('init_state', ({ grid: initialGrid, me: myData, leaderboard: initialLb }) => {
      setGrid(initialGrid);
      setMe(myData);
      setLeaderboard(initialLb);
    });

    socket.on('block_updated', (updatedBlock) => {
      setGrid(prev => {
        const newGrid = [...prev];
        const row = [...newGrid[updatedBlock.y]];
        row[updatedBlock.x] = updatedBlock;
        newGrid[updatedBlock.y] = row;
        return newGrid;
      });
    });

    socket.on('sync_block', (syncedBlock) => {
      // Revert optimistic update
      setGrid(prev => {
        const newGrid = [...prev];
        const row = [...newGrid[syncedBlock.y]];
        row[syncedBlock.x] = syncedBlock;
        newGrid[syncedBlock.y] = row;
        return newGrid;
      });
    });

    socket.on('leaderboard_updated', (lb) => {
      setLeaderboard(lb);
    });

    return () => {
      socket.off('init_state');
      socket.off('block_updated');
      socket.off('sync_block');
      socket.off('leaderboard_updated');
    };
  }, []);

  // Cooldown timer loop
  useEffect(() => {
    let animationFrame;
    const updateCooldown = () => {
      const now = Date.now();
      const timePassed = now - lastClaimRef.current;
      if (timePassed < COOLDOWN_MS) {
        setCooldown(timePassed / COOLDOWN_MS);
        animationFrame = requestAnimationFrame(updateCooldown);
      } else {
        setCooldown(1);
      }
    };
    if (lastClaimRef.current > 0) {
      animationFrame = requestAnimationFrame(updateCooldown);
    } else {
      setCooldown(1);
    }
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  const handleClaim = useCallback((x, y) => {
    const now = Date.now();
    if (now - lastClaimRef.current < COOLDOWN_MS) return;

    // Optimistic Update
    setGrid(prev => {
      const newGrid = [...prev];
      const row = [...newGrid[y]];
      if (row[x].color === me?.color) return prev;
      
      row[x] = { ...row[x], color: me?.color, ownerId: me?.id };
      newGrid[y] = row;
      return newGrid;
    });

    lastClaimRef.current = now;
    setCooldown(0);
    
    const updateCooldown = () => {
      const timePassed = Date.now() - lastClaimRef.current;
      if (timePassed < COOLDOWN_MS) {
        setCooldown(timePassed / COOLDOWN_MS);
        requestAnimationFrame(updateCooldown);
      } else {
        setCooldown(1);
      }
    };
    requestAnimationFrame(updateCooldown);

    socket.emit('claim_block', { x, y });
  }, [me]);

  if (grid.length === 0) {
    return <div className="flex items-center justify-center h-screen bg-slate-900 text-white">Loading grid...</div>;
  }

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans">
      <Sidebar me={me} cooldown={cooldown} leaderboard={leaderboard} />

      <div className="flex-1 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 to-slate-950 flex items-center justify-center relative overflow-auto p-8">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
          backgroundImage: 'linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}></div>

        <div className="relative z-10 shadow-2xl rounded-lg p-2 bg-slate-900/50 backdrop-blur border border-slate-800">
          <div 
            className="grid gap-[1px] bg-slate-800"
            style={{ 
              gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))` 
            }}
          >
            {grid.map((row, y) => (
              row.map((block, x) => (
                <Block 
                  key={`${x}-${y}`} 
                  block={block} 
                  onClaim={handleClaim} 
                  myColor={me?.color} 
                />
              ))
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
