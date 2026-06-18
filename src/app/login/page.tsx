"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin() {
  console.log("LOGIN CLICKED");
  setLoading(true);

  try {
    const res = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    console.log("FULL SUPABASE RESPONSE:", res);

    if (res.error) {
      alert("ERROR: " + res.error.message);
      console.log("LOGIN ERROR:", res.error);
      return;
    }

    if (!res.data || !res.data.user) {
      alert("NO USER RETURNED");
      console.log("NO USER:", res);
      return;
    }

    
    router.push("/dashboard");

  } catch (err) {
    console.log("CATCH ERROR:", err);
    alert("CATCH ERROR: " + JSON.stringify(err));
  } finally {
    setLoading(false);
  }
}

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center px-6 py-10">

      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col items-center justify-center text-center">

          <Image
            src="/logo.png"
            alt="Logo"
            width={300}
            height={300}
          />

          <h1 className="text-4xl font-bold text-slate-900 mt-4">
            Fortiva Logistics
          </h1>

          <p className="text-slate-600 mt-4 max-w-md">
            Fast, secure and reliable global logistics and shipment tracking.
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white w-full max-w-md mx-auto p-8 rounded-2xl shadow-xl">

          <h1 className="text-3xl font-bold text-slate-900 mb-6">
            Login
          </h1>

          {/* EMAIL */}
          <div className="mb-4">
            <label className="font-semibold text-slate-900">
              Email Address
            </label>

            <input
              type="email"
              className="w-full mt-2 p-3 border rounded-lg text-slate-900"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* PASSWORD */}
          <div className="mb-4">
            <label className="font-semibold text-slate-900">
              Password
            </label>

            <div className="relative mt-2">

              <input
                type={showPassword ? "text" : "password"}
                className="w-full p-3 border rounded-lg pr-20 text-slate-900"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600 font-semibold"
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>
          </div>

          {/* LOGIN BUTTON */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* SIGNUP */}
          <div className="mt-6 text-center text-sm">
            <span className="text-slate-900">New user? </span>
            <Link href="/signup" className="text-blue-600 font-bold hover:underline">
              Sign up
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}