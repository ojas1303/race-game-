import { Player } from '../types/game';
import { Trophy, Medal } from 'lucide-react';

interface LeaderboardProps {
  players: Player[];
}

export const Leaderboard = ({ players }: LeaderboardProps) => {
  const sortedPlayers = [...players].sort((a, b) => b.progress - a.progress);

  const getMedalIcon = (position: number) => {
    if (position === 1) return <Trophy className="w-5 h-5 text-yellow-400" />;
    if (position === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (position === 3) return <Medal className="w-5 h-5 text-orange-600" />;
    return null;
  };

  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700/50 p-6">
      <h2 className="text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
        <Trophy className="w-6 h-6" />
        Leaderboard
      </h2>

      <div className="space-y-2">
        {sortedPlayers.map((player, index) => (
          <div
            key={player.id}
            className={`flex items-center justify-between p-3 rounded-lg transition-all ${
              index < 3
                ? 'bg-gray-700/50 border border-gray-600/50'
                : 'bg-gray-800/30'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 flex justify-center">
                {getMedalIcon(index + 1) || (
                  <span className="text-gray-500 font-semibold">#{index + 1}</span>
                )}
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-300">{player.name}</div>
                <div className="text-xs text-gray-500 font-mono">
                  {player.address.slice(0, 6)}...{player.address.slice(-4)}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-cyan-400">{player.progress}%</div>
              <div className="text-xs text-gray-500">Progress</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
