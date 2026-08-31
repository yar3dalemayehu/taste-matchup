export type SpotifyArtist = {
  id: string;
  name: string;
  genres?: string[];
  images: { url: string }[];
};

export async function fetchTopArtists(accessToken: string) {
  const res = await fetch(
    "https://api.spotify.com/v1/me/top/artists?limit=50&time_range=medium_term",
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );

  if (!res.ok) {
    throw new Error(`Spotify top artists request failed: ${res.status}`);
  }

  const data = await res.json();
  return data.items as SpotifyArtist[];
}

// Turn a list of artists into a genre -> weight map, so two users who
// listen to different artists in the same scene still score as close.
export function buildGenreWeights(artists: SpotifyArtist[]) {
  const weights: Record<string, number> = {};

  artists.forEach((artist, index) => {
    // Higher-ranked artists (closer to the top of the user's list)
    // contribute more weight to their genres.
    const rankWeight = 1 - index / artists.length;
    (artist.genres ?? []).forEach((genre) => {
      weights[genre] = (weights[genre] ?? 0) + rankWeight;
    });
  });

  return weights;
}
