import { memo } from 'react';

// Memoize individual blocks to prevent re-rendering all 2500 on every single update
const Block = memo(({ block, onClaim, myColor }) => {
  const isMine = block.color === myColor;
  
  return (
    <div
      onClick={() => onClaim(block.x, block.y)}
      className={`grid-block w-4 h-4 rounded-sm border border-slate-800/50 cursor-pointer shadow-sm relative ${
        block.color ? 'animate-pop-in' : 'hover:bg-slate-700/50 bg-slate-800/20'
      }`}
      style={{
        backgroundColor: block.color || '',
        boxShadow: block.color ? `0 0 10px ${block.color}40` : ''
      }}
    >
      {/* Inner glow for owned blocks */}
      {isMine && (
        <div className="absolute inset-0 border border-white/30 rounded-sm pointer-events-none" />
      )}
    </div>
  );
}, (prev, next) => prev.block.color === next.block.color && prev.myColor === next.myColor);

export default Block;
