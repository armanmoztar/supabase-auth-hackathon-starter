"use client";

import { useState } from "react";
import { supabase } from "@/lib/SupabaseClient";

export default function Login() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    // Step 1: Call supabase.auth.signInWithOtp(...)
    // Step 2: Pass the email state
    // Step 3: Add redirect to /dashboard
    // Step 4: Handle errors with setMessage
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Login</h1>

      <input
        type="email"
        placeholder="john_doe@cmd-f.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full p-2 rounded text-black"
      />

      <button
        onClick={handleLogin}
        className="bg-white text-black px-4 py-2 rounded w-full"
      >
        Send Login Link
      </button>

      {message && <p>{message}</p>}
      <p className="text-sm text-zinc-400">⚠️ Don&apos;t spam the button — Supabase has email rate limits!</p>
    </div>
  );
}
