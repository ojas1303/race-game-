import { Player } from '../types/game';

export const generatePlaceholderPlayers = (currentAddress?: string): Player[] => {
  const names = ['SpeedDemon', 'TurboMax', 'NitroKing', 'RaceQueen', 'VelocityX'];
  const players: Player[] = [];

  if (currentAddress) {
    players.push({
      id: currentAddress,
      address: currentAddress,
      name: 'You',
      progress: 0,
      position: 1,
    });
  }

  for (let i = 0; i < 4; i++) {
    const address = `0x${Math.random().toString(16).substring(2, 42)}`;
    players.push({
      id: address,
      address,
      name: names[i],
      progress: Math.floor(Math.random() * 50),
      position: i + 2,
    });
  }

  return players;
};

export const calculateMoveAmount = (): number => {
  return Math.floor(Math.random() * 11) + 5;
};

export const movePlayerForward = (players: Player[], playerAddress: string): Player[] => {
  return players.map((player) => {
    if (player.address.toLowerCase() === playerAddress.toLowerCase()) {
      const moveAmount = calculateMoveAmount();
      return {
        ...player,
        progress: Math.min(player.progress + moveAmount, 100),
      };
    }
    return player;
  });
};

export const simulateOtherPlayersMovement = (players: Player[]): Player[] => {
  return players.map((player) => {
    if (Math.random() > 0.7 && player.progress < 100) {
      const moveAmount = Math.floor(Math.random() * 8) + 2;
      return {
        ...player,
        progress: Math.min(player.progress + moveAmount, 100),
      };
    }
    return player;
  });
};
