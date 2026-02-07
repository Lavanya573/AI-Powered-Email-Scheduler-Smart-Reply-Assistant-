"use client";

import { signIn } from "next-auth/react";

export default function Login() {
  return (
    <div className="h-screen flex items-center justify-center">
      <button
        onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
        className="bg-black text-white px-6 py-3 rounded"
      >
        Sign in with Google
      </button>
    </div>
  );
}
