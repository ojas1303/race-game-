import { Loader2, Wallet } from 'lucide-react';

interface HeaderProps {
  account: string | null;
  isConnecting: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
  shortenAddress: (address: string) => string;
}

export const Header = ({ account, isConnecting, onConnect, onDisconnect, shortenAddress }: HeaderProps) => {
  return (
    <header className="bg-gray-900/50 backdrop-blur-md border-b border-cyan-500/20 sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-4xl">🏁</div>
          <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            BlockRace
          </h1>
        </div>

        {!account ? (
          <button
            onClick={onConnect}
            disabled={isConnecting}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center gap-2 shadow-lg shadow-cyan-500/20"
          >
            {isConnecting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Connecting...</span>
              </>
            ) : (
              <>
                <Wallet className="w-5 h-5" />
                <span>Connect Wallet</span>
              </>
            )}
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <div className="bg-gray-800/80 backdrop-blur-sm border border-cyan-500/30 px-4 py-2.5 rounded-lg flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-cyan-300 font-mono">{shortenAddress(account)}</span>
            </div>
            <button
              onClick={onDisconnect}
              className="text-gray-400 hover:text-red-400 transition-colors text-sm"
            >
              Disconnect
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
