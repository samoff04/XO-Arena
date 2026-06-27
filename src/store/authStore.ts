import { create } from "zustand";
import { supabase } from "../lib/supabase";
import type { Profile } from "../lib/supabase";

interface AuthState {
  user: any;
  profile: Profile | null;
  loading: boolean;
  signUp: (email: string, password: string, username: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  fetchProfile: () => Promise<void>;
  updateProfile: (data: Partial<Profile>) => Promise<void>;
}

const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  loading: true,

  signUp: async (email, password, username) => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
    if (data.user) {
      await supabase.from("profiles").insert({
        id: data.user.id,
        username,
        avatar_url: `https://api.dicebear.com/8.x/avataaars/svg?seed=${username}`,
        wins: 0,
        losses: 0,
        draws: 0,
        elo: 1000,
      });
      set({ user: data.user });
      await get().fetchProfile();
    }
  },

  signIn: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    set({ user: data.user });
    await get().fetchProfile();
  },

  signInWithGoogle: async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
    if (error) throw error;
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null, profile: null });
  },

  fetchProfile: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { set({ loading: false }); return; }
    const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
    set({ user, profile: data, loading: false });
  },

  updateProfile: async (updates) => {
    const { user } = get();
    if (!user) return;
    const { data } = await supabase.from("profiles").update(updates).eq("id", user.id).select().single();
    set({ profile: data });
  },
}));

supabase.auth.onAuthStateChange(async (_event, session) => {
  if (session?.user) {
    useAuthStore.setState({ user: session.user });
    await useAuthStore.getState().fetchProfile();
  } else {
    useAuthStore.setState({ user: null, profile: null, loading: false });
  }
});

export default useAuthStore;