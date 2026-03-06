"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/SupabaseClient";

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) setUser(session.user);
    };
    getSession();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  // Optional: Add Google OAuth login
  // const handleGoogleLogin = async () => {
  //   await supabase.auth.signInWithOAuth({ provider: "google" });
  // };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Home</h1>
      {user ? (
        <>
          <p>Logged in as: {user.email}</p>
          <button onClick={handleLogout} className="bg-white text-black px-4 py-2 rounded">
            Logout
          </button>
        </>
      ) : (
        <>
          <a href="/login" className="underline">Go to Login</a>
          {/* Optional: Google sign-in button
          <button
            onClick={handleGoogleLogin}
            className="flex items-center justify-center gap-3 bg-white text-gray-700 font-medium px-4 py-2 rounded-full border border-gray-300 hover:bg-gray-50 transition-colors shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5">
              <path fill="#EA4335" d="M24 9.5c3.14 0 5.95 1.08 8.17 2.86l6.08-6.08C34.46 3.1 29.5 1 24 1 14.82 1 7.07 6.48 3.64 14.28l7.08 5.5C12.4 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.5 24.5c0-1.64-.15-3.22-.42-4.75H24v9h12.67c-.55 2.96-2.2 5.47-4.67 7.15l7.18 5.57C43.38 37.1 46.5 31.27 46.5 24.5z"/>
              <path fill="#FBBC05" d="M10.72 28.22A14.6 14.6 0 0 1 9.5 24c0-1.47.25-2.9.69-4.22l-7.08-5.5A23.93 23.93 0 0 0 0 24c0 3.87.93 7.53 2.56 10.77l8.16-6.55z"/>
              <path fill="#34A853" d="M24 47c5.5 0 10.12-1.82 13.5-4.95l-7.18-5.57C28.54 37.96 26.38 38.5 24 38.5c-6.26 0-11.6-4.22-13.28-9.94l-8.16 6.55C6.07 41.52 14.35 47 24 47z"/>
            </svg>
            Sign in with Google
          </button> */}
        </>
      )}
    </div>
  );
}
