import { motion } from "framer-motion";
import { Minus } from "lucide-react";
import useGameStore from "../store/gameStore";

export default function ScoreBoard() {
  const { scores, currentPlayer, phase, mode } = useGameStore();

  const label = (p: "X" | "O") => {
    if (mode === "ai") return p === "X" ? "You" : "AI";
    return `Player ${p}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-3 gap-3"
    >
      {(["X", "O"] as const).map((p) => (
        <motion.div
          key={p}
          animate={phase === "playing" && currentPlayer === p ? { scale: [1, 1.04, 1], transition: { repeat: Infinity, duration: 1.5 } } : { scale: 1 }}
          className={`rounded-2xl p-4 text-center border transition-all ${currentPlayer === p && phase === "playing" ? p === "X" ? "border-game-x bg-game-x/10" : "border-game-o bg-game-o/10" : "border-game-border bg-game-card"}`}
        >
          <div className={`text-3xl font-black ${p === "X" ? "gradient-x" : "gradient-o"}`}>{scores[p]}</div>
          <div className="text-xs text-game-muted mt-0.5">{label(p)}</div>
          <div className={`text-base font-bold mt-0.5 ${p === "X" ? "text-game-x" : "text-game-o"}`}>{p}</div>
        </motion.div>
      ))}
      <div className="rounded-2xl p-4 text-center border border-game-border bg-game-card">
        <div className="text-3xl font-black text-game-muted">{scores.draws}</div>
        <div className="text-xs text-game-muted mt-0.5">Draws</div>
        <Minus size={16} className="mx-auto mt-1 text-game-muted" />
      </div>
    </motion.div>
  );
}