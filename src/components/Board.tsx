import { motion } from "framer-motion";
import Cell from "./Cell";
import useGameStore from "../store/gameStore";
import { useGame } from "../hooks/useGame";

export default function Board() {
  const { board, winningCells, makeMove } = useGameStore();
  const { canMove } = useGame();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 22 }}
      className="w-full max-w-sm mx-auto"
    >
      <div className="grid grid-cols-3 gap-3 p-4 rounded-3xl bg-slate-800/50 border border-game-border">
        {board.map((value, index) => (
          <Cell
            key={index}
            index={index}
            value={value}
            isWinning={winningCells.includes(index)}
            canClick={canMove(index)}
            onClick={() => makeMove(index)}
          />
        ))}
      </div>
    </motion.div>
  );
}