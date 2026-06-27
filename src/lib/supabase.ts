import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseKey);

export type Profile = {
  id: string;
  username: string;
  avatar_url: string;
  wins: number;
  losses: number;
  draws: number;
  elo: number;
  created_at: string;
};

export type LeaderboardEntry = Profile & { rank: number };