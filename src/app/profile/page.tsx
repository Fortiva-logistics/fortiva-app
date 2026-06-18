"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const loadProfile = async () => {
      const { data: authData } = await supabase.auth.getUser();

      if (!authData.user) return;

      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", authData.user.id)
        .single();

      setProfile(data);
    };

    loadProfile();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black p-10">

      <div className="max-w-7xl mx-auto flex gap-12 items-start">

  {/* LOGO CARD */}
  <div className="w-80 flex justify-center">

  <img
    src="/logo.png"
    alt="Company Logo"
    className="w-72 h-72 object-contain"
  />

</div>

  {/* PROFILE CARD */}
  <div className="flex-1 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

    <h1 className="text-4xl font-bold text-white mb-8">
      My Profile
    </h1>
    <div className="flex justify-center mb-8">

  <div className="w-40 h-40 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-6xl text-white">
  👤
</div>

</div>

    <div className="space-y-6">

      <div>
        <p className="text-slate-400">Full Name</p>
        <p className="text-white text-xl">
          {profile?.full_name || "-"}
        </p>
      </div>

      <div>
        <p className="text-slate-400">Email</p>
        <p className="text-white text-xl">
          {profile?.email || "-"}
        </p>
      </div>

      <div>
        <p className="text-slate-400">Phone</p>
        <p className="text-white text-xl">
          {profile?.phone || "-"}
        </p>
      </div>

      <div>
        <p className="text-slate-400">Address</p>
        <p className="text-white text-xl">
          {profile?.address || "-"}
        </p>
      </div>

      <div className="border-t border-zinc-700 pt-8">

        <h2 className="text-2xl font-bold text-white mb-6">
          Next Of Kin
        </h2>

        <div className="space-y-4">

          <div>
            <p className="text-slate-400">Name</p>
            <p className="text-white">
              {profile?.next_of_kin_name || "-"}
            </p>
          </div>

          <div>
            <p className="text-slate-400">Relationship</p>
            <p className="text-white">
              {profile?.next_of_kin_relationship || "-"}
            </p>
          </div>

          <div>
            <p className="text-slate-400">Address</p>
            <p className="text-white">
              {profile?.next_of_kin_address || "-"}
            </p>
          </div>

          <div>
            <p className="text-slate-400">Contact</p>
            <p className="text-white">
              {profile?.next_of_kin_contact || "-"}
            </p>
          </div>

        </div>

      </div>

    </div>

  </div>

</div>
</div>
  );
}
