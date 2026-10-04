# Runout

Match with people whose Spotify taste overlaps with yours. No playlists are
read or written; just top artists and genres, used to compute a similarity
score.

## How matching works

- **Artist score** - Jaccard similarity between your top-50 artists and
  theirs (what fraction of the combined set you both have).
- **Genre score** - cosine similarity between weighted genre vectors, so
  people who listen to different artists in the same scene still match.
- **Combined score** - `60% artist + 40% genre`, shown as a percentage.
