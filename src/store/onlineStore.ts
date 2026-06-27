import { create } from "zustand";
import { socket } from "../lib/socket";
import type { ChatMessage } from "../types/index";

interface OnlineState {
  roomCode: string;
  playerSymbol: "X" | "O" | null;
  onlineBoard: (string | null)[];
  onlineCurrentPlayer: "X" | "O";
  onlineWinner: string | null;
  onlineWinningCells: number[];
  onlineStatus: "idle" | "waiting" | "playing" | "won" | "draw";
  onlineScores: { X: number; O: number; draws: number };
  opponent: { username: string; avatar: string } | null;
  messages: ChatMessage[];
  isConnected: boolean;
  connectSocket: () => void;
  createRoom: (username: string, avatar: string) => void;
  joinRoom: (code: string, username: string, avatar: string) => void;
  makeOnlineMove: (index: number) => void;
  requestRematch: () => void;
  sendMessage: (text: string, username: string) => void;
  resetOnline: () => void;
}

const useOnlineStore = create<OnlineState>((set, get) => ({
  roomCode: "",
  playerSymbol: null,
  onlineBoard: Array(9).fill(null),
  onlineCurrentPlayer: "X",
  onlineWinner: null,
  onlineWinningCells: [],
  onlineStatus: "idle",
  onlineScores: { X: 0, O: 0, draws: 0 },
  opponent: null,
  messages: [],
  isConnected: false,

  connectSocket: () => {
    if (!socket.connected) socket.connect();
    socket.off();
    socket.on("connect", () => set({ isConnected: true }));
    socket.on("disconnect", () => set({ isConnected: false }));
    socket.on("room_created", ({ code }: any) => {
      set({ roomCode: code, playerSymbol: "X", onlineStatus: "waiting" });
    });
    socket.on("room_updated", ({ room }: any) => {
      const { playerSymbol } = get();
      const opp = room.players.find((p: any) => p.symbol !== playerSymbol);
      if (opp) set({ opponent: { username: opp.username, avatar: opp.avatar } });
    });
    socket.on("game_started", ({ room }: any) => {
      const { playerSymbol } = get();
      const opp = room.players.find((p: any) => p.symbol !== playerSymbol);
      set({
        onlineStatus: "playing",
        onlineBoard: room.board,
        onlineCurrentPlayer: room.currentPlayer,
        opponent: opp ? { username: opp.username, avatar: opp.avatar } : null,
      });
    });
    socket.on("move_made", ({ room }: any) => {
      set({
        onlineBoard: room.board,
        onlineCurrentPlayer: room.currentPlayer,
        onlineWinner: room.winner,
        onlineWinningCells: room.winningCells,
        onlineStatus: room.status,
        onlineScores: room.scores,
      });
    });
    socket.on("game_over", ({ room }: any) => {
      set({
        onlineStatus: room.status,
        onlineWinner: room.winner,
        onlineWinningCells: room.winningCells,
        onlineScores: room.scores,
      });
    });
    socket.on("rematch_started", ({ room }: any) => {
      set({
        onlineBoard: room.board,
        onlineCurrentPlayer: "X",
        onlineWinner: null,
        onlineWinningCells: [],
        onlineStatus: "playing",
      });
    });
    socket.on("new_message", ({ message }: any) => {
      set((s) => ({ messages: [...s.messages, message] }));
    });
    socket.on("error", ({ message }: any) => console.error("Socket:", message));
  },

  createRoom: (username, avatar) => socket.emit("create_room", { username, avatar }),

  joinRoom: (code, username, avatar) => {
    set({ playerSymbol: "O" });
    socket.emit("join_room", { code, username, avatar });
  },

  makeOnlineMove: (index) => {
    const { roomCode, onlineBoard, onlineCurrentPlayer, playerSymbol, onlineStatus } = get();
    if (onlineStatus !== "playing" || onlineBoard[index] || onlineCurrentPlayer !== playerSymbol) return;
    socket.emit("make_move", { code: roomCode, index });
  },

  requestRematch: () => socket.emit("request_rematch", { code: get().roomCode }),

  sendMessage: (text, username) => socket.emit("send_message", { code: get().roomCode, text, username }),

  resetOnline: () => {
    socket.disconnect();
    set({
      roomCode: "",
      playerSymbol: null,
      onlineBoard: Array(9).fill(null),
      onlineCurrentPlayer: "X",
      onlineWinner: null,
      onlineWinningCells: [],
      onlineStatus: "idle",
      onlineScores: { X: 0, O: 0, draws: 0 },
      opponent: null,
      messages: [],
      isConnected: false,
    });
  },
}));

export default useOnlineStore;