export interface Player {
  id: string;
  address: string;
  name: string;
  progress: number;
  position: number;
}

export interface GameState {
  players: Player[];
  isGameActive: boolean;
  winner: string | null;
}
