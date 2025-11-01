import { ChevronRight, Zap } from 'lucide-react';

interface GameControlsProps {
  account: string | null;
  isMoving: boolean;
  onMoveForward: () => void;
  onJoinRace: () => void;
}

export const GameControls = ({ account, isMoving, onMoveForward }: GameControlsProps) => {
  if (!account) {
    return (
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl border border-gray-700/50 p-8 text-center">
        <div className="text-6xl mb-4">🔐</div>
        <h3 className="text-xl font-semibold text-gray-300 mb-2">
          Connect Your Wallet to Play
        </h3>
        <p className="text-gray-500">
          Connect your MetaMask wallet to join the race and compete with other players!
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-xl border border-cyan-500/30 p-8 shadow-xl shadow-cyan-500/10">
      <div className="flex items-center gap-3 mb-6">
        <Zap className="w-8 h-8 text-yellow-400" />
        <h2 className="text-2xl font-bold text-cyan-400">Race Controls</h2>
      </div>

      <p className="text-gray-400 mb-6">
        Push the pedal and move forward in the race! Each move gets you closer to victory.
      </p>

      <button
        onClick={onMoveForward}
        disabled={isMoving}
        className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3 shadow-lg shadow-cyan-500/30"
      >
        {isMoving ? (
          <>
            <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Moving Forward...</span>
          </>
        ) : (
          <>
            <span>Move Forward</span>
            <ChevronRight className="w-6 h-6" />
          </>
        )}
      </button>

      <div className="mt-4 text-center text-sm text-gray-500">
        Each move advances you 5-15% randomly
      </div>
    </div>
  );
};
