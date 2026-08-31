# Runout

Match with people whose Spotify taste overlaps with yours. No playlists are
read or written — just top artists and genres, used to compute a similarity
score.

## How matching works

- **Artist score** — Jaccard similarity between your top-50 artists and
  theirs (what fraction of the combined set you both have).
- **Genre score** — cosine similarity between weighted genre vectors, so
  people who listen to different artists in the same scene still match.
- **Combined score** — `60% artist + 40% genre`, shown as a percentage.

## Setup

### 1. Spotify app
Create an app at https://developer.spotify.com/dashboard.
- Add `http://127.0.0.1:3000/api/auth/callback/spotify` as a redirect URI.
  Spotify retired `localhost` redirect URIs on Nov 27, 2025 — it has to be
  the literal loopback IP `127.0.0.1`, not the `localhost` alias, or the
  dashboard will reject it as "not secure."
- Copy the Client ID and Client Secret into `.env.local`.
- While your app is in **Development Mode**, only users you explicitly add
  under "Users and Access" in the dashboard can sign in — this caps you at
  25 testers. Submitting for Extended Quota Mode lifts that once you're
  ready for more users.

### 2. Supabase
Create a free project at https://supabase.com.
- Run `supabase/schema.sql` in the SQL editor to create the `profiles` table.
- Copy the Project URL and the `service_role` key (Settings → API) into
  `.env.local`. The service role key is used server-side only — it's never
  exposed to the browser.

### 3. Local env
```bash
cp .env.local.example .env.local
# fill in the values
npm install
npm run dev
```
`npm run dev` binds to `127.0.0.1:3000`. Open the app at
**http://127.0.0.1:3000** — not `http://localhost:3000` — since Spotify's
token exchange checks the redirect URI's host exactly, and a mismatch there
fails the login with "Invalid redirect URI."

### 4. Deploy (free)
- Push to GitHub, import into Vercel.
- Add the same env vars in Vercel's project settings, with `NEXTAUTH_URL`
  set to your production URL.
- Add `https://<your-domain>/api/auth/callback/spotify` as a second redirect
  URI in the Spotify dashboard.

## Notes / next steps

- There's no discovery UI yet beyond "everyone who's synced" — fine for a
  small friend group, but worth adding pagination or filters as the profile
  table grows.
- Profiles are just top-artist snapshots; re-syncing overwrites the old one,
  so there's no history of how someone's taste changes over time.
- Letterboxd is intentionally left out for this pass — the `genre_weights`
  and matching approach are structured so a second signal (film taste) can
  be added later without reworking the scoring.
