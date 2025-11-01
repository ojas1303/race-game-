import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';
import { Header } from './components/Header';
import { RaceTrack } from './components/RaceTrack';
import { Leaderboard } from './components/Leaderboard';
import { GameControls } from './components/GameControls';
import { Toast, ToastContainer } from './components/Toast';
import { useWallet } from './hooks/useWallet';
import { Player } from './types/game';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from './contractConfig';
import {
  generatePlaceholderPlayers,
  movePlayerForward,
  simulateOtherPlayersMovement,
} from './utils/gameLogic';

interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

function App() {
  const { account, isConnecting, error, connectWallet, disconnectWallet, shortenAddress } = useWallet();
  const [players, setPlayers] = useState<Player[]>([]);
  const [isMoving, setIsMoving] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [contract, setContract] = useState<ethers.Contract | null>(null);

  // Initialize contract when wallet connects
  useEffect(() => {
    const initContract = async () => {
      if (window.ethereum && account) {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const instance = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
        setContract(instance);
      }
    };
    initContract();
  }, [account]);

  // Generate placeholder players
  useEffect(() => {
    setPlayers(generatePlaceholderPlayers(account || undefined));
  }, [account]);

  // Toast notifications
  useEffect(() => {
    if (account) showToast('Wallet connected successfully! 🎉', 'success');
  }, [account]);

  useEffect(() => {
    if (error) showToast(error, 'error');
  }, [error]);

  // Simulate other players' movement
  useEffect(() => {
    const interval = setInterval(() => {
      setPlayers((prev) => simulateOtherPlayersMovement(prev));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const handleJoinRace = useCallback(async () => {
    if (!contract) return showToast('Contract not ready.', 'error');

    try {
      const tx = await contract.joinRace();
      await tx.wait();
      showToast('You joined the race! 🏁', 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to join race.', 'error');
    }
  }, [contract]);

  const handleMoveForward = useCallback(async () => {
    if (!contract || !account) return showToast('Wallet not connected.', 'error');
    setIsMoving(true);

    try {
      const tx = await contract.moveForward();
      await tx.wait();
      setPlayers((prev) => movePlayerForward(prev, account));
      showToast('You moved forward! 🚀', 'success');
    } catch (err) {
      console.error(err);
      showToast('Transaction failed. Try again!', 'error');
    } finally {
      setIsMoving(false);
    }
  }, [contract, account]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <div className="relative z-10">
        {/* Header */}
        <Header
          account={account}
          isConnecting={isConnecting}
          onConnect={connectWallet}
          onDisconnect={disconnectWallet}
          shortenAddress={shortenAddress}
        />

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Welcome to BlockRace 🏎️
            </h2>
            <p className="text-gray-400">
              Compete with others and be the first to reach the finish line!
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <RaceTrack players={players} currentPlayerAddress={account} />
              <GameControls
                account={account}
                isMoving={isMoving}
                onMoveForward={handleMoveForward}
                onJoinRace={handleJoinRace}
              />
            </div>

            <div className="lg:col-span-1">
              <Leaderboard players={players} />
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-gray-900/50 backdrop-blur-md border-t border-cyan-500/20 mt-12 py-6">
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-400 text-lg">
              Built for Web3 Gamers <span className="inline-block animate-pulse">💥</span>
            </p>
          </div>
        </footer>

        {/* Toast Notifications */}
        <ToastContainer>
          {toasts.map((toast) => (
            <Toast
              key={toast.id}
              message={toast.message}
              type={toast.type}
              onClose={() => removeToast(toast.id)}
            />
          ))}
        </ToastContainer>
      </div>
    </div>
  );
}

export default App; // ✅ REQUIRED (fixes white screen)
