import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Trophy, ArrowLeft, Crown, Medal } from "lucide-react";
import { supabase } from "../../lib/supabase";
import type { LeaderboardEntry } from "../../lib/supabase";

interface Props { onBack: () => void; }

export default function Leaderboard({ onBack }: Props) {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from("leaderboard").select("*").then(({ data }) => { setEntries(data || []); setLoading(false); });
  }, []);

  const rankIcon = (rank: number) => {
    if (rank === 1) return <Crown size={18} className="text-yellow-400" />;
    if (rank === 2) return <Medal size={18} className="text-slate-300" />;
    if (rank === 3) return <Medal size={18} className="text-amber-600" />;
    return <span className="text-game-muted text-sm font-bold w-[18px] text-center">{rank}</span>;
  };

  const rankBorder = (rank: number) => {
    if (rank === 1) return "border-yellow-500/40 bg-yellow-500/5";
    if (rank === 2) return "border-slate-400/40 bg-slate-400/5";
    if (rank === 3) return "border-amber-600/40 bg-amber-600/5";
    return "border-game-border bg-game-card";
  };

  const winRate = (e: LeaderboardEntry) => {
    const total = e.wins + e.losses + e.draws;
    return total === 0 ? "0%" : `${Math.round((e.wins / total) * 100)}%`;
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-4 w-full">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="text-game-muted hover:text-white transition-colors"><ArrowLeft size={20} /></button>
        <Trophy size={20} className="text-yellow-400" />
        <h2 className="text-xl font-bold text-white">Leaderboard</h2>
      </div>

      {loading ? (
        <div className="text-center py-16 text-game-muted">Loading rankings...</div>
      ) : entries.length === 0 ? (
        <div className="text-center py-16 text-game-muted">
          <Trophy size={40} className="mx-auto mb-3 opacity-30" />
          <p>No players yet. Be the first!</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {entries.map((entry, i) => (
            <motion.div key={entry.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
              className={`flex items-center gap-3 p-4 rounded-2xl border ${rankBorder(entry.rank)}`}>
              <div className="w-6 flex items-center justify-center shrink-0">{rankIcon(entry.rank)}</div>
              <img src={entry.avatar_url} alt={entry.username} className="w-10 h-10 rounded-full border-2 border-game-border shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="font-bold text-white truncate">{entry.username}</div>
                <div className="text-xs text-game-muted">{entry.wins}W {entry.losses}L {entry.draws}D {winRate(entry)} WR</div>
              </div>
              <div className="text-right shrink-0">
                <div className="font-black text-sky-400 text-lg">{entry.elo}</div>
                <div className="text-xs text-game-muted">ELO</div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}