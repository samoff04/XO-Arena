import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Home } from "lucide-react";
import useGameStore from "../store/gameStore";

interface Props { onHome: () => void; }

export default function GameStatus({ onHome }: Props) {
  const { phase, winner, currentPlayer, isAiThinking, mode, resetGame } = useGameStore();

  const text = () => {
    if (phase === "won") return mode === "ai" ? (winner === "X" ? "You Win!" : "AI Wins!") : `Player ${winner} Wins!`;
    if (phase === "draw") return "It's a Draw!";
    if (isAiThinking) return "AI is thinking...";
    return mode === "ai" ? (currentPlayer === "X" ? "Your turn" : "AI's turn") : `Player ${currentPlayer}'s turn`;
  };

  const isOver = phase === "won" || phase === "draw";

  return (
    <div className="flex flex-col items-center gap-4">
      <AnimatePresence mode="wait">
        <motion.p
          key={text()}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          className={`text-xl font-bold text-center ${phase === "won" ? "text-green-400" : phase === "draw" ? "text-yellow-400" : isAiThinking ? "text-sky-400 animate-pulse" : currentPlayer === "X" ? "text-game-x" : "text-game-o"}`}
        >
          {text()}
        </motion.p>
      </AnimatePresence>
      {isOver && (
        <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} className="flex gap-3">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={resetGame}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 text-white font-bold text-sm">
            <RefreshCw size={15} /> Play Again
          </motion.button>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onHome}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-game-card border border-game-border text-white font-bold text-sm">
            <Home size={15} /> Menu
          </motion.button>
        </motion.div>
      )}
    </div>
  );
}