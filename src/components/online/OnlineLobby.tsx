import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Copy, Users, ArrowLeft, Loader2, Hash } from "lucide-react";
import useOnlineStore from "../../store/onlineStore";
import useAuthStore from "../../store/authStore";
import toast from "react-hot-toast";

interface Props { onBack: () => void; onGameStart: () => void; }

export default function OnlineLobby({ onBack, onGameStart }: Props) {
  const [view, setView] = useState<"choice" | "create" | "join">("choice");
  const [joinCode, setJoinCode] = useState("");
  const { profile } = useAuthStore();
  const { connectSocket, createRoom, joinRoom, roomCode, onlineStatus } = useOnlineStore();

  const username = profile?.username || "Guest";
  const avatar = profile?.avatar_url || `https://api.dicebear.com/8.x/avataaars/svg?seed=${username}`;

  useEffect(() => { connectSocket(); }, []);
  useEffect(() => { if (onlineStatus === "playing") onGameStart(); }, [onlineStatus]);

  const handleCreate = () => { createRoom(username, avatar); setView("create"); };
  const handleJoin = () => {
    if (!joinCode.trim()) return toast.error("Enter a room code");
    joinRoom(joinCode.toUpperCase(), username, avatar);
  };
  const copy = () => { navigator.clipboard.writeText(roomCode); toast.success("Copied!"); };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-5 w-full">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="text-game-muted hover:text-white transition-colors"><ArrowLeft size={20} /></button>
        <h2 className="text-xl font-bold text-white">Online Multiplayer</h2>
      </div>

      {view === "choice" && (
        <div className="flex flex-col gap-3">
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleCreate}
            className="w-full flex items-center gap-4 p-5 rounded-2xl border border-game-border bg-game-card hover:border-sky-500 transition-all group text-left">
            <div className="w-12 h-12 rounded-xl bg-sky-500/20 flex items-center justify-center group-hover:bg-sky-500 transition-colors">
              <Users size={24} className="text-sky-400 group-hover:text-white transition-colors" />
            </div>
            <div>
              <div className="font-bold text-white">Create Room</div>
              <div className="text-xs text-game-muted">Get a 6-letter code to share with a friend</div>
            </div>
          </motion.button>

          <div className="p-5 rounded-2xl border border-game-border bg-game-card">
            <div className="flex items-center gap-2 mb-3">
              <Hash size={16} className="text-game-muted" />
              <span className="font-bold text-white text-sm">Join a Room</span>
            </div>
            <div className="flex gap-2">
              <input type="text" maxLength={6} placeholder="XXXXXX" value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                className="flex-1 px-4 py-3 rounded-xl bg-slate-800 border border-game-border text-white placeholder-game-muted focus:outline-none focus:border-sky-500 transition-colors text-sm font-mono tracking-widest uppercase" />
              <button onClick={handleJoin} className="px-5 py-3 rounded-xl bg-sky-500 text-white font-bold text-sm hover:bg-sky-400 transition-colors">Join</button>
            </div>
          </div>
        </div>
      )}

      {view === "create" && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-6 p-8 rounded-2xl border border-game-border bg-game-card">
          {onlineStatus === "waiting" ? (
            <>
              <div className="text-center">
                <p className="text-sm text-game-muted mb-3">Share this code with your friend</p>
                <div className="text-6xl font-black font-mono tracking-widest text-white">{roomCode}</div>
              </div>
              <button onClick={copy} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-700 text-white font-bold text-sm hover:bg-slate-600 transition-colors">
                <Copy size={16} /> Copy Code
              </button>
              <div className="flex items-center gap-3 text-game-muted text-sm">
                <Loader2 size={16} className="animate-spin" /> Waiting for opponent...
              </div>
            </>
          ) : (
            <div className="text-green-400 font-bold text-lg">Opponent joined! Starting...</div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}