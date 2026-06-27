import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, RefreshCw, Home, Wifi } from "lucide-react";
import useOnlineStore from "../../store/onlineStore";
import useAuthStore from "../../store/authStore";

interface Props { onHome: () => void; }

export default function OnlineGame({ onHome }: Props) {
  const [msg, setMsg] = useState("");
  const chatRef = useRef<HTMLDivElement>(null);
  const { onlineBoard, onlineCurrentPlayer, playerSymbol, onlineWinner, onlineWinningCells, onlineStatus, onlineScores, opponent, messages, makeOnlineMove, requestRematch, sendMessage, resetOnline } = useOnlineStore();
  const { profile } = useAuthStore();

  const username = profile?.username || "You";
  const isMyTurn = onlineCurrentPlayer === playerSymbol;
  const isOver = onlineStatus === "won" || onlineStatus === "draw";

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  const statusText = () => {
    if (onlineStatus === "draw") return "Draw!";
    if (onlineStatus === "won") return onlineWinner === playerSymbol ? "You Win!" : `${opponent?.username || "Opponent"} Wins!`;
    return isMyTurn ? "Your turn" : `${opponent?.username || "Opponent"}'s turn`;
  };

  const send = () => {
    if (!msg.trim()) return;
    sendMessage(msg.trim(), username);
    setMsg("");
  };

  const goHome = () => { resetOnline(); onHome(); };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-4 w-full">
      <div className="flex items-center justify-end gap-1.5 text-xs text-green-400">
        <Wifi size={12} /><span>Connected</span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {(["X", "O"] as const).map((p) => {
          const isMe = p === playerSymbol;
          const lbl = isMe ? username : (opponent?.username || "Opponent");
          return (
            <div key={p} className={`rounded-2xl p-3 text-center border transition-all ${onlineCurrentPlayer === p && onlineStatus === "playing" ? p === "X" ? "border-game-x bg-game-x/10" : "border-game-o bg-game-o/10" : "border-game-border bg-game-card"}`}>
              <div className={`text-2xl font-black ${p === "X" ? "gradient-x" : "gradient-o"}`}>{onlineScores[p]}</div>
              <div className="text-xs text-game-muted truncate mt-0.5">{lbl}</div>
              <div className={`text-sm font-bold ${p === "X" ? "text-game-x" : "text-game-o"}`}>{p}</div>
            </div>
          );
        })}
        <div className="rounded-2xl p-3 text-center border border-game-border bg-game-card">
          <div className="text-2xl font-black text-game-muted">{onlineScores.draws}</div>
          <div className="text-xs text-game-muted mt-0.5">Draws</div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.p key={statusText()} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className={`text-center text-lg font-bold ${onlineStatus === "won" && onlineWinner === playerSymbol ? "text-green-400" : onlineStatus === "won" ? "text-red-400" : onlineStatus === "draw" ? "text-yellow-400" : isMyTurn ? (playerSymbol === "X" ? "text-game-x" : "text-game-o") : "text-game-muted"}`}>
          {statusText()}
        </motion.p>
      </AnimatePresence>

      <div className="grid grid-cols-3 gap-3 p-4 rounded-3xl bg-slate-800/50 border border-game-border">
        {onlineBoard.map((value, index) => {
          const isWin = onlineWinningCells.includes(index);
          const canClick = !value && isMyTurn && onlineStatus === "playing";
          return (
            <motion.button key={index}
              whileHover={canClick ? { scale: 1.06 } : {}}
              whileTap={canClick ? { scale: 0.94 } : {}}
              onClick={() => makeOnlineMove(index)}
              disabled={!canClick}
              className={`aspect-square rounded-2xl border-2 flex items-center justify-center text-5xl font-black transition-all ${isWin ? "cell-glow-win border-green-500 bg-green-500/10" : value === "X" ? "cell-glow-x border-game-x/50 bg-game-x/5" : value === "O" ? "cell-glow-o border-game-o/50 bg-game-o/5" : "border-game-border bg-game-card"} ${canClick ? "cursor-pointer hover:border-slate-500" : "cursor-default"}`}>
              {value && (
                <motion.span initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className={isWin ? "text-green-400" : value === "X" ? "gradient-x" : "gradient-o"}>
                  {value}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>

      {isOver && (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex gap-3 justify-center">
          <button onClick={requestRematch} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 text-white font-bold text-sm hover:bg-sky-400 transition-colors">
            <RefreshCw size={15} /> Rematch
          </button>
          <button onClick={goHome} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-game-card border border-game-border text-white font-bold text-sm hover:border-slate-500 transition-colors">
            <Home size={15} /> Menu
          </button>
        </motion.div>
      )}

      <div className="rounded-2xl border border-game-border bg-game-card overflow-hidden">
        <div className="px-4 py-2.5 border-b border-game-border text-xs font-bold text-game-muted uppercase tracking-wider">Live Chat</div>
        <div ref={chatRef} className="h-32 overflow-y-auto p-3 flex flex-col gap-1.5">
          {messages.length === 0 && <p className="text-xs text-game-muted text-center mt-8">Say something!</p>}
          {messages.map((m) => (
            <div key={m.id} className={`flex gap-2 text-xs ${m.username === username ? "flex-row-reverse" : ""}`}>
              <span className="font-bold text-sky-400 shrink-0">{m.username}</span>
              <span className={`rounded-lg px-2 py-1 ${m.username === username ? "bg-sky-500/20 text-white" : "bg-slate-700 text-slate-300"}`}>{m.text}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-2 p-3 border-t border-game-border">
          <input value={msg} onChange={(e) => setMsg(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Type a message..."
            className="flex-1 px-3 py-2 rounded-lg bg-slate-800 border border-game-border text-white placeholder-game-muted focus:outline-none focus:border-sky-500 text-xs transition-colors" />
          <button onClick={send} className="px-3 py-2 rounded-lg bg-sky-500 text-white hover:bg-sky-400 transition-colors"><Send size={14} /></button>
        </div>
      </div>
    </motion.div>
  );
}