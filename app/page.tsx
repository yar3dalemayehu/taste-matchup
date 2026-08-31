import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import SignInButton from "./sign-in-button";
import Footer from "./footer";

export default async function Home() {
  const session = await getServerSession(authOptions);
  if (session) redirect("/dashboard");

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="track-index mb-4">SIDE A — TRACK 01</p>
      <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight max-w-2xl">
        Find the person building the same crate as you.
      </h1>
      <p className="text-muted mt-5 max-w-md">
        Runout reads your top artists and genres from Spotify and matches you
        with listeners whose taste actually overlaps with yours — no quizzes,
        no swiping.
      </p>
      <div className="mt-10">
        <SignInButton />
      </div>
      <p className="text-xs text-muted mt-6 max-w-sm">
        We only ever read your top artists — never your playlists, and we
        never post on your behalf.
      </p>
      <Footer />
    </main>
  );
}
