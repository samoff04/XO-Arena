import { Board, Player } from "./types";

const COMBOS = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

export function checkWinner(board: Board): { winner: Player; cells: number[] } {
  for (const [a, b, c] of COMBOS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c])
      return { winner: board[a], cells: [a, b, c] };
  }
  return { winner: null, cells: [] };
}

export function checkDraw(board: Board): boolean {
  return board.every(Boolean) && !checkWinner(board).winner;
}