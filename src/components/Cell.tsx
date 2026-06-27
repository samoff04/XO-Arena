import { motion } from "framer-motion";
import type { Player } from "../types/index";

interface Props {
  value: Player;
  index: number;
  isWinning: boolean;
  canClick: boolean;
  onClick: () => void;
}

export default function Cell({ value, isWinning, canClick, onClick }: Props) {
  return (
    <motion.button
      whileHover={canClick ? { scale: 1.06 } : {}}
      whileTap={canClick ? { scale: 0.94 } : {}}
      onClick={onClick}
      className={`aspect-square w-full rounded-2xl border-2 flex items-center justify-center text-5xl font-black transition-all duration-300 select-none ${isWinning ? "cell-glow-win border-green-500 bg-green-500/10" : value === "X" ? "cell-glow-x border-game-x/50 bg-game-x/5" : value === "O" ? "cell-glow-o border-game-o/50 bg-game-o/5" : "border-game-border bg-game-card"} ${canClick && !value ? "cursor-pointer hover:border-slate-500" : "cursor-default"}`}
    >
      {value && (
        <motion.span
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className={isWinning ? "text-green-400" : value === "X" ? "gradient-x" : "gradient-o"}
        >
          {value}
        </motion.span>
      )}
    </motion.button>
  );
}