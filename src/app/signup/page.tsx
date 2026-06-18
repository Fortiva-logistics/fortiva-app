"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup() {
    setLoading(true);

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Account created successfully!");
    router.push("/login");
  }

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-16 items-center">

        <div className="hidden md:flex flex-col items-center">
          <Image
            src="/logo.png"
            alt="Fortiva Logistics"
            width={350}
            height={350}
            priority
          />

          <h1 className="mt-6 text-5xl font-bold text-slate-900">
            Fortiva Logistics
          </h1>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-2">
            Sign Up
          </h2>

          <p className="text-slate-600 mb-8">
            Create your customer account.
          </p>

          <div className="space-y-6">

            <div>
              <label className="block text-lg font-bold text-slate-900 mb-3">
  Email Address
</label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-2 border-slate-400 rounded-xl px-4 py-4 text-lg text-slate-900 placeholder-slate-500 focus:outline-none focus:border-blue-600"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-lg font-bold text-slate-900 mb-3">
  Password
</label>

              <input
  type="password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full border-2 border-slate-400 rounded-xl px-4 py-4 text-lg text-slate-900 placeholder-slate-500 focus:outline-none focus:border-blue-600"
  placeholder="Enter your password"
/>
            </div>

            <button
              onClick={handleSignup}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold"
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>
          </div>

          <div className="mt-8 text-center font-bold text-slate-900">
  Already have an account?{" "}
            <Link
              href="/login"
              className="font-bold text-blue-600 underline hover:text-blue-700"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}