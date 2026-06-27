import type { Board, Player } from "../types/index";

export const WINNING_COMBOS = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6],
];

export function checkWinner(board: Board): { winner: Player; cells: number[] } {
  for (const [a, b, c] of WINNING_COMBOS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], cells: [a, b, c] };
    }
  }
  return { winner: null, cells: [] };
}

export function checkDraw(board: Board): boolean {
  return board.every(Boolean) && !checkWinner(board).winner;
}

export function getAvailableMoves(board: Board): number[] {
  return board.reduce<number[]>((acc, v, i) => (v === null ? [...acc, i] : acc), []);
}

function minimax(board: Board, isMaximizing: boolean, depth: number, alpha: number, beta: number): number {
  const { winner } = checkWinner(board);
  if (winner === "O") return 10 - depth;
  if (winner === "X") return depth - 10;
  if (!getAvailableMoves(board).length) return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (const move of getAvailableMoves(board)) {
      board[move] = "O";
      best = Math.max(best, minimax(board, false, depth + 1, alpha, beta));
      board[move] = null;
      alpha = Math.max(alpha, best);
      if (beta <= alpha) break;
    }
    return best;
  } else {
    let best = Infinity;
    for (const move of getAvailableMoves(board)) {
      board[move] = "X";
      best = Math.min(best, minimax(board, true, depth + 1, alpha, beta));
      board[move] = null;
      beta = Math.min(beta, best);
      if (beta <= alpha) break;
    }
    return best;
  }
}

export function getBestMove(board: Board): number {
  let bestScore = -Infinity;
  let bestMove = -1;
  for (const move of getAvailableMoves(board)) {
    board[move] = "O";
    const score = minimax([...board], false, 0, -Infinity, Infinity);
    board[move] = null;
    if (score > bestScore) { bestScore = score; bestMove = move; }
  }
  return bestMove;
}

export function getRandomMove(board: Board): number {
  const moves = getAvailableMoves(board);
  return moves[Math.floor(Math.random() * moves.length)];
}

export function generateRoomCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}