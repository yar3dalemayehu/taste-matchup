"use client";

import { signIn } from "next-auth/react";

export default function SignInButton() {
  return (
    <button
      onClick={() => signIn("spotify", { callbackUrl: "/dashboard" })}
      className="bg-gold text-ink font-semibold px-6 py-3 rounded-sleeve hover:brightness-110 transition"
    >
      Connect Spotify
    </button>
  );
}
