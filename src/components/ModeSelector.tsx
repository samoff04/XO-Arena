import { motion } from "framer-motion";
import { Users, Bot, Wifi } from "lucide-react";
import type { GameMode, Difficulty } from "../types/index";
import useGameStore from "../store/gameStore";

const MODES = [
  { id: "local",  label: "Local 1v1", desc: "Play with a friend on this device", icon: Users },
  { id: "ai",     label: "vs AI",     desc: "Challenge the Minimax engine",      icon: Bot  },
  { id: "online", label: "Online",    desc: "Real-time match with anyone",       icon: Wifi },
] as const;

interface Props { onStart: () => void; }

export default function ModeSelector({ onStart }: Props) {
  const { mode, difficulty, setMode, setDifficulty } = useGameStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      className="flex flex-col items-center gap-6 w-full"
    >
      <div className="text-center">
        <h1 className="text-5xl font-black gradient-title mb-1">XO Arena</h1>
        <p className="text-game-muted text-sm">Choose your game mode to start</p>
      </div>

      <div className="flex flex-col gap-3 w-full">
        {MODES.map(({ id, label, desc, icon: Icon }) => (
          <motion.button
            key={id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setMode(id as GameMode)}
            className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-left ${mode === id ? "border-sky-500 bg-sky-500/10" : "border-game-border bg-game-card hover:border-slate-500"}`}
          >
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${mode === id ? "bg-sky-500" : "bg-slate-700"}`}>
              <Icon size={22} className="text-white" />
            </div>
            <div className="flex-1">
              <div className="font-bold text-white">{label}</div>
              <div className="text-xs text-game-muted">{desc}</div>
            </div>
            {mode === id && (
              <motion.div layoutId="mode-dot" className="w-5 h-5 rounded-full bg-sky-500 flex items-center justify-center shrink-0">
                <div className="w-2 h-2 rounded-full bg-white" />
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>

      {mode === "ai" && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="w-full">
          <p className="text-sm text-game-muted font-medium mb-3">AI Difficulty</p>
          <div className="grid grid-cols-2 gap-3">
            {(["easy", "hard"] as Difficulty[]).map((d) => (
              <button key={d} onClick={() => setDifficulty(d)}
                className={`py-3 rounded-xl font-bold capitalize transition-all text-sm ${difficulty === d ? d === "easy" ? "bg-green-500 text-white" : "bg-red-500 text-white" : "bg-game-card border border-game-border text-game-muted hover:border-slate-500"}`}>
                {d === "easy" ? "Easy" : "Hard"}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={onStart}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-black text-lg shadow-lg shadow-sky-500/25"
      >
        Start Game
      </motion.button>
    </motion.div>
  );
}