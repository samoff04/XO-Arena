import { create } from "zustand";
import type { GameState, GameActions, GameMode, Difficulty } from "../types/index";
import { checkWinner, checkDraw, getBestMove, getRandomMove } from "../utils/gameLogic";

const emptyBoard = () => Array(9).fill(null);

const useGameStore = create<GameState & GameActions>((set, get) => ({
  board: emptyBoard(),
  currentPlayer: "X",
  winner: null,
  winningCells: [],
  phase: "idle",
  mode: "local",
  difficulty: "hard",
  scores: { X: 0, O: 0, draws: 0 },
  isAiThinking: false,

  makeMove: (index) => {
    const { board, currentPlayer, phase, mode, difficulty } = get();
    if (board[index] || phase !== "playing") return;

    const next = [...board];
    next[index] = currentPlayer;

    const { winner, cells } = checkWinner(next);
    const isDraw = !winner && checkDraw(next);

    set((s) => ({
      board: next,
      currentPlayer: currentPlayer === "X" ? "O" : "X",
      winner,
      winningCells: cells,
      phase: winner ? "won" : isDraw ? "draw" : "playing",
      scores: winner
        ? { ...s.scores, [winner]: s.scores[winner as "X" | "O"] + 1 }
        : isDraw
        ? { ...s.scores, draws: s.scores.draws + 1 }
        : s.scores,
    }));

    if (!winner && !isDraw && mode === "ai") {
      set({ isAiThinking: true });
      const aiBoard = [...next];
      setTimeout(() => {
        const aiMove = difficulty === "hard" ? getBestMove(aiBoard) : getRandomMove(aiBoard);
        if (aiMove === -1) { set({ isAiThinking: false }); return; }
        aiBoard[aiMove] = "O";
        const { winner: w2, cells: c2 } = checkWinner(aiBoard);
        const d2 = !w2 && checkDraw(aiBoard);
        set((s) => ({
          board: aiBoard,
          currentPlayer: "X",
          winner: w2,
          winningCells: c2,
          phase: w2 ? "won" : d2 ? "draw" : "playing",
          isAiThinking: false,
          scores: w2
            ? { ...s.scores, O: s.scores.O + 1 }
            : d2
            ? { ...s.scores, draws: s.scores.draws + 1 }
            : s.scores,
        }));
      }, 600);
    }
  },

  resetGame: () => set({
    board: emptyBoard(),
    currentPlayer: "X",
    winner: null,
    winningCells: [],
    phase: "playing",
    isAiThinking: false,
  }),

  resetScores: () => set({ scores: { X: 0, O: 0, draws: 0 } }),
  setMode: (mode: GameMode) => set({ mode, phase: "idle" }),
  setDifficulty: (difficulty: Difficulty) => set({ difficulty }),
  setAiThinking: (isAiThinking: boolean) => set({ isAiThinking }),
}));

export default useGameStore;