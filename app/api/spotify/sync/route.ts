import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase";
import { fetchTopArtists, buildGenreWeights } from "@/lib/spotify";

export async function POST() {
  const session = await getServerSession(authOptions);

  if (!session?.accessToken || !session.spotifyId) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  try {
    const artists = await fetchTopArtists(session.accessToken);
    const genreWeights = buildGenreWeights(artists);

    const { error } = await supabaseAdmin.from("profiles").upsert({
      spotify_id: session.spotifyId,
      display_name: session.user?.name ?? "Unnamed listener",
      image_url: session.user?.image ?? null,
      top_artists: artists.map((a) => ({
        id: a.id,
        name: a.name,
        genres: a.genres ?? [],
      })),
      genre_weights: genreWeights,
      updated_at: new Date().toISOString(),
    });

    if (error) throw error;

    return NextResponse.json({ ok: true, artistCount: artists.length });
  } catch (err) {
    console.error("Sync failed", err);
    return NextResponse.json({ error: "Sync failed" }, { status: 500 });
  }
}
