import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { supabaseAdmin, Profile } from "@/lib/supabase";
import { rankMatches } from "@/lib/matching";

export async function GET() {
  const session = await getServerSession(authOptions);

  if (!session?.spotifyId) {
    return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  }

  const { data: me, error: meError } = await supabaseAdmin
    .from("profiles")
    .select("*")
    .eq("spotify_id", session.spotifyId)
    .single();

  if (meError || !me) {
    return NextResponse.json(
      { error: "No profile yet — sync your Spotify data first." },
      { status: 404 }
    );
  }

  const { data: others, error: othersError } = await supabaseAdmin
    .from("profiles")
    .select("*")
    .neq("spotify_id", session.spotifyId);

  if (othersError) {
    return NextResponse.json({ error: "Failed to load matches" }, { status: 500 });
  }

  const matches = rankMatches(me as Profile, (others ?? []) as Profile[]);

  return NextResponse.json({ matches });
}
