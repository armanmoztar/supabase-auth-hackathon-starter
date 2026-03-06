"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/SupabaseClient";

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Step 1: Get the current session from Supabase
    // Step 2: If there IS a session, store the user in state

  }, []);

  const handleLogout = async () => {
    // Step 1: Call supabase.auth.signOut()
    // Step 2: Redirect to /login

  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Home</h1>

      {/* Step 1: If user is logged in, show their email and a logout button */}
      {/* Step 2: If user is NOT logged in, show a link/button to /login */}
    </div>
  );
}
