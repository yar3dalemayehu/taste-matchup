import { createClient } from "@supabase/supabase-js";

// Server-only client using the service role key. Never import this
// from a client component — it bypasses row-level security.
export const supabaseAdmin = createClient(
  process.env.SUPABASE_URL as string,
  process.env.SUPABASE_SERVICE_ROLE_KEY as string,
  { auth: { persistSession: false } }
);

export type Profile = {
  spotify_id: string;
  display_name: string;
  image_url: string | null;
  top_artists: { id: string; name: string; genres: string[] }[];
  genre_weights: Record<string, number>;
  updated_at: string;
};
