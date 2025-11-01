import { Player } from '../types/game';
import { Flag, Trophy } from 'lucide-react';

interface RaceTrackProps {
  players: Player[];
  currentPlayerAddress: string | null;
}

export const RaceTrack = ({ players, currentPlayerAddress }: RaceTrackProps) => {
  const sortedPlayers = [...players].sort((a, b) => b.progress - a.progress);

  return (
    <div className="space-y-4">
      {sortedPlayers.map((player, index) => {
        const isCurrentPlayer = player.address.toLowerCase() === currentPlayerAddress?.toLowerCase();
        const isWinner = player.progress >= 100;

        return (
          <div
            key={player.id}
            className={`bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border transition-all ${
              isCurrentPlayer
                ? 'border-cyan-500 shadow-lg shadow-cyan-500/20'
                : 'border-gray-700/50'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                {index === 0 && player.progress > 0 && (
                  <Trophy className="w-5 h-5 text-yellow-400" />
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`font-semibold ${isCurrentPlayer ? 'text-cyan-400' : 'text-gray-300'}`}>
                      {player.name}
                    </span>
                    {isCurrentPlayer && (
                      <span className="bg-cyan-500/20 text-cyan-400 text-xs px-2 py-0.5 rounded-full border border-cyan-500/30">
                        You
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-500 font-mono">
                    {player.address.slice(0, 6)}...{player.address.slice(-4)}
                  </div>
                </div>
              </div>
              <div className={`text-lg font-bold ${isWinner ? 'text-yellow-400' : 'text-cyan-400'}`}>
                {player.progress}%
              </div>
            </div>

            <div className="relative h-8 bg-gray-900/50 rounded-full overflow-hidden border border-gray-700/50">
              <div
                className={`absolute top-0 left-0 h-full transition-all duration-500 ease-out ${
                  isCurrentPlayer
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500'
                    : 'bg-gradient-to-r from-purple-500 to-pink-500'
                }`}
                style={{ width: `${Math.min(player.progress, 100)}%` }}
              >
                <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
              </div>

              <div
                className="absolute top-1/2 -translate-y-1/2 transition-all duration-500 ease-out"
                style={{ left: `calc(${Math.min(player.progress, 100)}% - 12px)` }}
              >
                <div className="text-2xl transform hover:scale-110 transition-transform">
                  🏎️
                </div>
              </div>

              <div className="absolute top-1/2 -translate-y-1/2 right-2">
                <Flag className="w-5 h-5 text-gray-600" />
              </div>
            </div>

            {isWinner && (
              <div className="mt-2 text-center">
                <span className="text-yellow-400 font-bold animate-pulse">
                  WINNER!
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
