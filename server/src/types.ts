export type Player = "X" | "O" | null;
export type Board = Player[];

export interface RoomPlayer {
  id: string;
  username: string;
  avatar: string;
  symbol: "X" | "O";
}

export interface ChatMessage {
  id: string;
  userId: string;
  username: string;
  text: string;
  timestamp: number;
}

export interface Room {
  code: string;
  players: RoomPlayer[];
  board: Board;
  currentPlayer: "X" | "O";
  winner: Player;
  winningCells: number[];
  status: "waiting" | "playing" | "won" | "draw";
  scores: { X: number; O: number; draws: number };
  spectators: string[];
  messages: ChatMessage[];
}