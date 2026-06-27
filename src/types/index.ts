export type Player = "X" | "O" | null;

export type Board = Player[];

export type GameMode = "local" | "ai" | "online";

export type Difficulty = "easy" | "hard";

export type GamePhase = "idle" | "playing" | "won" | "draw";

export interface Score {
  X: number;
  O: number;
  draws: number;
}

export interface GameState {
  board: Board;
  currentPlayer: Player;
  winner: Player;
  winningCells: number[];
  phase: GamePhase;
  mode: GameMode;
  difficulty: Difficulty;
  scores: Score;
  isAiThinking: boolean;
}

export interface GameActions {
  makeMove: (index: number) => void;
  resetGame: () => void;
  resetScores: () => void;
  setMode: (mode: GameMode) => void;
  setDifficulty: (d: Difficulty) => void;
  setAiThinking: (v: boolean) => void;
}

export interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  text: string;
  timestamp: number;
}

export interface RoomPlayer {
  id: string;
  username: string;
  avatar: string;
  symbol: "X" | "O";
}

export interface Room {
  code: string;
  players: RoomPlayer[];
  board: Board;
  currentPlayer: "X" | "O";
  winner: Player;
  winningCells: number[];
  status: "waiting" | "playing" | "won" | "draw";
  scores: Score;
  spectators: string[];
  messages: ChatMessage[];
}