"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import MatchDial from "../dial";
import Footer from "../footer";

type Match = {
  spotifyId: string;
  displayName: string;
  imageUrl: string | null;
  score: number;
  sharedArtists: string[];
  sharedGenres: string[];
};

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [matches, setMatches] = useState<Match[] | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
  }, [status, router]);

  async function loadMatches() {
    setError(null);
    const res = await fetch("/api/matches");
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Couldn't load matches.");
      setMatches([]);
      return;
    }
    setMatches(data.matches);
  }

  async function handleSync() {
    setSyncing(true);
    setError(null);
    const res = await fetch("/api/spotify/sync", { method: "POST" });
    setSyncing(false);
    if (!res.ok) {
      setError("Sync failed — try again in a moment.");
      return;
    }
    loadMatches();
  }

  useEffect(() => {
    if (status === "authenticated") loadMatches();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  if (status !== "authenticated") return null;

  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <header className="flex items-center justify-between mb-10">
        <div>
          <p className="track-index">SIDE B — YOUR MATCHES</p>
          <h1 className="text-3xl font-bold">
            {session.user?.name ?? "Your"} crate
          </h1>
        </div>
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="text-sm text-muted hover:text-paper transition"
        >
          Sign out
        </button>
      </header>

      <button
        onClick={handleSync}
        disabled={syncing}
        className="bg-teal text-ink font-semibold px-5 py-2.5 rounded-sleeve hover:brightness-110 transition disabled:opacity-50 mb-10"
      >
        {syncing ? "Syncing…" : "Sync my Spotify taste"}
      </button>

      {error && <p className="text-sm text-gold mb-6">{error}</p>}

      {matches === null && <p className="text-muted">Loading matches…</p>}

      {matches?.length === 0 && !error && (
        <p className="text-muted">
          No one else has synced yet — you&apos;re first on the shelf. Invite
          a friend to connect their Spotify.
        </p>
      )}

      <ul className="space-y-4">
        {matches?.map((match, i) => (
          <li key={match.spotifyId} className="sleeve p-5 flex gap-5 items-center">
            <MatchDial score={match.score} />
            <div className="flex-1">
              <p className="font-semibold text-lg">{match.displayName}</p>
              {match.sharedArtists.length > 0 && (
                <div className="mt-2">
                  {match.sharedArtists.slice(0, 4).map((artist, idx) => (
                    <p key={artist} className="text-sm text-muted">
                      <span className="track-index mr-2">
                        A{idx + 1}
                      </span>
                      {artist}
                    </p>
                  ))}
                </div>
              )}
              {match.sharedGenres.length > 0 && (
                <p className="text-xs text-muted mt-3">
                  {match.sharedGenres.slice(0, 4).join(" · ")}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
      <Footer />
    </main>
  );
}
