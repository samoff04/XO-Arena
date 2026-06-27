import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, User, Globe } from "lucide-react";
import useAuthStore from "../../store/authStore";
import toast from "react-hot-toast";

interface Props { onClose: () => void; }

function Input({ icon: Icon, ...props }: any) {
  return (
    <div className="relative">
      <Icon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-game-muted pointer-events-none" />
      <input {...props} className="w-full pl-9 pr-4 py-3 rounded-xl bg-slate-800 border border-game-border text-white placeholder-game-muted focus:outline-none focus:border-sky-500 transition-colors text-sm" />
    </div>
  );
}

export default function AuthModal({ onClose }: Props) {
  const [tab, setTab] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn, signUp, signInWithGoogle } = useAuthStore();

  const submit = async () => {
    if (!email || !password) return toast.error("Fill all fields");
    if (tab === "signup" && !username) return toast.error("Enter a username");
    setLoading(true);
    try {
      if (tab === "login") { await signIn(email, password); toast.success("Welcome back!"); }
      else { await signUp(email, password, username); toast.success("Account created!"); }
      onClose();
    } catch (e: any) {
      toast.error(e.message || "Authentication failed");
    } finally { setLoading(false); }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-sm bg-game-card border border-game-border rounded-3xl p-6 shadow-2xl"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">{tab === "login" ? "Welcome back" : "Create account"}</h2>
          <button onClick={onClose} className="text-game-muted hover:text-white transition-colors p-1"><X size={20} /></button>
        </div>

        <div className="flex gap-1 p-1 bg-slate-800 rounded-xl mb-5">
          {(["login", "signup"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${tab === t ? "bg-sky-500 text-white" : "text-game-muted hover:text-white"}`}>
              {t === "login" ? "Log In" : "Sign Up"}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <AnimatePresence>
            {tab === "signup" && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                <Input icon={User} type="text" placeholder="Username" value={username} onChange={(e: any) => setUsername(e.target.value)} />
              </motion.div>
            )}
          </AnimatePresence>
          <Input icon={Mail} type="email" placeholder="Email address" value={email} onChange={(e: any) => setEmail(e.target.value)} />
          <Input icon={Lock} type="password" placeholder="Password" value={password} onChange={(e: any) => setPassword(e.target.value)} />
          <button onClick={submit} disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-bold text-sm disabled:opacity-50 mt-1">
            {loading ? "Please wait..." : tab === "login" ? "Log In" : "Create Account"}
          </button>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-game-border" />
            <span className="text-xs text-game-muted">or</span>
            <div className="flex-1 h-px bg-game-border" />
          </div>
          <button onClick={signInWithGoogle}
            className="w-full py-3 rounded-xl border border-game-border bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 hover:border-slate-500 transition-colors">
            <Globe size={16} /> Continue with Google
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}