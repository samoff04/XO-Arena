import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gamepad2, Trophy, LogIn, LogOut } from "lucide-react";
import ModeSelector from "./components/ModeSelector";
import Board from "./components/Board";
import GameStatus from "./components/GameStatus";
import ScoreBoard from "./components/ScoreBoard";
import OnlineLobby from "./components/online/OnlineLobby";
import OnlineGame from "./components/online/OnlineGame";
import Leaderboard from "./components/leaderboard/Leaderboard";
import AuthModal from "./components/auth/AuthModal";
import useGameStore from "./store/gameStore";
import useAuthStore from "./store/authStore";

type Screen = "menu" | "game" | "online-lobby" | "online-game" | "leaderboard";

export default function App() {
  const [screen, setScreen] = useState<Screen>("menu");
  const [showAuth, setShowAuth] = useState(false);
  const { mode, resetGame, resetScores } = useGameStore();
  const { user, profile, signOut, fetchProfile } = useAuthStore();

  useEffect(() => { fetchProfile(); }, []);

  const handleStart = () => {
    if (mode === "online") { setScreen("online-lobby"); return; }
    resetGame();
    useGameStore.setState({ phase: "playing" });
    setScreen("game");
  };

  const handleHome = () => {
    resetScores();
    useGameStore.setState({ phase: "idle" });
    setScreen("menu");
  };

  const slide = (dir: 1 | -1) => ({
    initial: { opacity: 0, x: 40 * dir },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 * dir },
    transition: { duration: 0.25 },
  });

  return (
    <div className="min-h-screen bg-game-bg flex flex-col">
      <motion.nav initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        className="w-full px-4 py-3 flex items-center justify-between glass border-b border-game-border sticky top-0 z-50">
        <button onClick={() => setScreen("menu")} className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center">
            <Gamepad2 size={16} className="text-white" />
          </div>
          <span className="font-black gradient-title text-lg tracking-tight">XO Arena</span>
        </button>
        <div className="flex items-center gap-2">
          <button onClick={() => setScreen("leaderboard")} className="p-2 rounded-xl text-game-muted hover:text-yellow-400 hover:bg-yellow-400/10 transition-all">
            <Trophy size={18} />
          </button>
          {user ? (
            <div className="flex items-center gap-2">
              {profile?.avatar_url && <img src={profile.avatar_url} alt={profile.username} className="w-8 h-8 rounded-full border-2 border-game-border" />}
              <span className="text-sm font-bold text-white hidden sm:block">{profile?.username}</span>
              <button onClick={signOut} className="p-2 rounded-xl text-game-muted hover:text-red-400 hover:bg-red-400/10 transition-all">
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button onClick={() => setShowAuth(true)} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/30 hover:bg-sky-500/20 transition-all text-sm font-bold">
              <LogIn size={15} /> Login
            </button>
          )}
        </div>
      </motion.nav>

      <main className="flex-1 flex items-start justify-center p-4 pt-6">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            {screen === "menu" && (
              <motion.div key="menu" {...slide(-1)}><ModeSelector onStart={handleStart} /></motion.div>
            )}
            {screen === "game" && (
              <motion.div key="game" {...slide(1)} className="flex flex-col gap-5">
                <ScoreBoard /><Board /><GameStatus onHome={handleHome} />
              </motion.div>
            )}
            {screen === "online-lobby" && (
              <motion.div key="lobby" {...slide(1)}>
                <OnlineLobby onBack={handleHome} onGameStart={() => setScreen("online-game")} />
              </motion.div>
            )}
            {screen === "online-game" && (
              <motion.div key="online-game" {...slide(1)}><OnlineGame onHome={handleHome} /></motion.div>
            )}
            {screen === "leaderboard" && (
              <motion.div key="leaderboard" {...slide(1)}><Leaderboard onBack={() => setScreen("menu")} /></motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <AnimatePresence>
        {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
      </AnimatePresence>
    </div>
  );
}