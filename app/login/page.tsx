"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e: any) {
    e.preventDefault();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (!error) {
      router.push("/admin");
    } else {
      alert("Login failed");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50">
      <form
        onSubmit={handleLogin}
        className="glass-card w-full max-w-md space-y-4 p-6"
      >
        <h1 className="text-2xl font-bold text-green-800">Admin Login</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full rounded-xl border p-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full rounded-xl border p-3"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="primary-button w-full">Login</button>
      </form>
    </main>
  );
}
