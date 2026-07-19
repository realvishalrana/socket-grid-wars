export default function Sidebar({ me, cooldown, leaderboard }) {
  return (
    <div className="w-80 bg-slate-900 border-r border-slate-800 p-6 flex flex-col shadow-xl z-20">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
          GridWars
        </h1>
        <p className="text-sm text-slate-400">Real-time multiplayer canvas.</p>
      </div>

      {me && (
        <div className="mb-8 p-4 rounded-xl bg-slate-800/50 border border-slate-700 backdrop-blur-sm">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Your Identity</h2>
          <div className="flex items-center gap-3">
            <div 
              className="w-8 h-8 rounded-full shadow-lg"
              style={{ backgroundColor: me.color, boxShadow: `0 0 15px ${me.color}80` }}
            ></div>
            <div>
              <div className="text-sm font-medium">Player {me.id.substring(0, 4)}</div>
              <div className="text-xs text-slate-500 font-mono">{me.color}</div>
            </div>
          </div>
          
          {/* Cooldown Bar */}
          <div className="mt-4">
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Energy</span>
              <span>{cooldown >= 1 ? 'Ready!' : 'Recharging...'}</span>
            </div>
            <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 transition-all duration-75 ease-linear"
                style={{ width: `${Math.min(cooldown * 100, 100)}%`, backgroundColor: cooldown >= 1 ? me.color : '#3b82f6' }}
              />
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto">
        <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center justify-between">
          <span>Leaderboard</span>
          <span className="bg-slate-800 px-2 py-0.5 rounded-full text-[10px]">Top 10</span>
        </h2>
        <ul className="space-y-2">
          {leaderboard.map((user, idx) => (
            <li key={user.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800/50 transition-colors">
              <div className="w-5 h-5 flex items-center justify-center font-bold text-xs text-slate-500">
                {idx + 1}
              </div>
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: user.color, boxShadow: `0 0 8px ${user.color}80` }}
              />
              <div className="flex-1 text-sm font-medium truncate">
                Player {user.id.substring(0, 4)} {user.id === me?.id && '(You)'}
              </div>
              <div className="text-xs font-mono font-bold bg-slate-800 px-2 py-1 rounded">
                {user.blocksOwned}
              </div>
            </li>
          ))}
          {leaderboard.length === 0 && (
            <div className="text-sm text-slate-500 italic">No blocks claimed yet.</div>
          )}
        </ul>
      </div>
    </div>
  );
}
