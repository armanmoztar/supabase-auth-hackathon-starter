"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/SupabaseClient";
// import { FcGoogle } from "react-icons/fc";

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
          {/* Optional: Google sign-in button */}
          {/* <button
            onClick={handleGoogleLogin}
            className="flex items-center justify-center gap-3 bg-white text-gray-700 font-medium px-4 py-2 rounded-full border border-gray-300 hover:bg-gray-50 transition-colors shadow-sm"
          >
            <FcGoogle size={20} />
            Sign in with Google
          </button> */}
        </>
      )}
    </div>
  );
}
