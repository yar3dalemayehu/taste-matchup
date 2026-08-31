import type { Profile } from "@/lib/supabase";

function jaccard(a: string[], b: string[]) {
  const setA = new Set(a);
  const setB = new Set(b);
  const intersection = [...setA].filter((x) => setB.has(x));
  const union = new Set([...setA, ...setB]);
  return union.size === 0 ? 0 : intersection.length / union.size;
}

function cosineSimilarity(a: Record<string, number>, b: Record<string, number>) {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  let dot = 0;
  let magA = 0;
  let magB = 0;

  keys.forEach((key) => {
    const va = a[key] ?? 0;
    const vb = b[key] ?? 0;
    dot += va * vb;
    magA += va * va;
    magB += vb * vb;
  });

  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

export type MatchResult = {
  spotifyId: string;
  displayName: string;
  imageUrl: string | null;
  score: number;
  sharedArtists: string[];
  sharedGenres: string[];
};

const ARTIST_WEIGHT = 0.6;
const GENRE_WEIGHT = 0.4;

export function scoreMatch(me: Profile, other: Profile): MatchResult {
  const myArtistIds = me.top_artists.map((a) => a.id);
  const theirArtistIds = other.top_artists.map((a) => a.id);

  const artistScore = jaccard(myArtistIds, theirArtistIds);
  const genreScore = cosineSimilarity(me.genre_weights, other.genre_weights);

  const combined = artistScore * ARTIST_WEIGHT + genreScore * GENRE_WEIGHT;

  const sharedArtists = other.top_artists
    .filter((a) => myArtistIds.includes(a.id))
    .map((a) => a.name)
    .slice(0, 6);

  const sharedGenres = Object.keys(other.genre_weights)
    .filter((g) => me.genre_weights[g])
    .sort((a, b) => (other.genre_weights[b] ?? 0) - (other.genre_weights[a] ?? 0))
    .slice(0, 6);

  return {
    spotifyId: other.spotify_id,
    displayName: other.display_name,
    imageUrl: other.image_url,
    score: Math.round(combined * 100),
    sharedArtists,
    sharedGenres,
  };
}

export function rankMatches(me: Profile, others: Profile[]) {
  return others
    .filter((o) => o.spotify_id !== me.spotify_id)
    .map((o) => scoreMatch(me, o))
    .sort((a, b) => b.score - a.score);
}
