"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Sidebar from "@/components/Sidebar";

function CircularProgress({ value = 68 }) {
  const radius = 75;
  const stroke = 12;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;

  const offset =
    circumference - (value / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg
        width="200"
        height="200"
        className="-rotate-90"
      >
        {/* Background Ring */}
        <circle
          cx="100"
          cy="100"
          r={normalizedRadius}
          stroke="#e5e7eb"
          strokeWidth={stroke}
          fill="none"
        />

        {/* Progress Ring */}
        <circle
          cx="100"
          cy="100"
          r={normalizedRadius}
          stroke="#2563eb"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 1.5s ease",
          }}
        />
      </svg>

      {/* Center Content */}
      <div className="absolute flex flex-col items-center">
        <span className="text-4xl font-bold text-black">
          {value}%
        </span>

        <span className="text-sm text-gray-500">
          Used
        </span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [profile, setProfile] = useState<any>(null);
  const [storage, setStorage] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      const { data: authData } = await supabase.auth.getUser();
      const currentUser = authData?.user;

      if (!currentUser) return;

      const { data: profileData } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", currentUser.id)
        .single();

      setProfile(profileData);

      const { data: storageData } = await supabase
        .from("customer_storage")
        .select("*")
        .eq("customer_id", currentUser.id)
        .single();

      setStorage(storageData);
    };

    load();
  }, []);

  return (
    <div className="min-h-screen flex bg-black">

      <Sidebar />

      <div className="flex-1 p-8 bg-gradient-to-br from-slate-950 via-slate-900 to-black">

  <div className="max-w-6xl mx-auto space-y-8">

          {/* HEADER */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
  <h1 className="text-4xl font-bold text-white">
    Storage Dashboard
  </h1>

  <p className="text-slate-300 mt-2 text-lg">
    👋 Welcome back, {profile?.full_name || "Customer"}
  </p>
</div>

          {/* STORAGE SUMMARY */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
  <h2 className="text-2xl font-bold text-white mb-6">
    Storage Summary
  </h2>

  <div className="grid md:grid-cols-2 gap-6 text-white">

    <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
      <p className="text-slate-400">Storage ID</p>
      <p className="font-bold text-lg">{storage?.unit_number || "-"}</p>
    </div>

    <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
      <p className="text-slate-400">Status</p>
      <p className="font-bold text-green-400">{storage?.status || "-"}</p>
    </div>

    <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
      <p className="text-slate-400">Monthly Fee</p>
      <p className="font-bold text-lg">${storage?.monthly_fee || 0}</p>
    </div>

    <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
      <p className="text-slate-400">Amount Owed</p>
      <p className="font-bold text-red-400">${storage?.outstanding_balance || 0}</p>
    </div>

  </div>
</div>

          {/* STORAGE OVERVIEW */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
  <h2 className="text-2xl font-bold text-white mb-6">
    Storage Overview
  </h2>

  <div className="grid md:grid-cols-3 gap-6 text-white">

    {[
      ["Unit Number", storage?.unit_number],
      ["Location", storage?.storage_location],
      ["Unit Size", storage?.unit_size],
      ["Status", storage?.status],
      ["Start Date", storage?.start_date],
      ["End Date", storage?.end_date],
    ].map(([label, value], i) => (
      <div
        key={i}
        className="p-5 rounded-2xl bg-white/5 border border-white/10"
      >
        <p className="text-slate-400 text-sm">{label}</p>
        <p className="font-semibold">{value || "-"}</p>
      </div>
    ))}

  </div>
</div>

          {/* STORED ITEMS */}
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

            <h2 className="text-2xl font-bold text-white mb-4">
  Stored Items
</h2>

<p className="text-slate-300 mb-6">
              {storage?.stored_items || "No stored items available."}
            </p>

            <p className="text-slate-300 mb-2">Description</p>

<p className="text-slate-300">
  {storage?.description || "No description available."}
</p>

          </div>

          {/* DASHBOARD INSIGHTS */}
          <div>

            <h2 className="text-3xl font-bold text-white mb-6">
              Dashboard Insights
            </h2>

            <div className="grid md:grid-cols-[2fr_1fr] gap-8">

              {/* PAYMENT SUMMARY */}
              <div className="bg-slate-300 rounded-3xl p-8 shadow-xl">

  <h3 className="text-3xl font-extrabold text-black mb-8">
  Payment Summary
</h3>

                <div className="space-y-6">

                  <div>
                    <p className="text-gray-700 font-semibold text-base">
  Monthly Rate
</p>

                    <p className="text-3xl font-bold text-black">
                      ${storage?.monthly_fee || 0}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-700 font-semibold text-base">
  Next Payment Due
</p>

                    <p className="text-xl font-semibold text-black">
                      {storage?.next_payment_date || "-"}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-700 font-semibold text-base">
  Outstanding Balance
</p>

                    <p className="text-3xl font-bold text-red-500">
                      ${storage?.outstanding_balance || 0}
                    </p>
                  </div>

                </div>
              </div>

              {/* STORAGE USAGE */}
              <div className="bg-slate-400 rounded-3xl p-8 shadow-xl flex flex-col items-center justify-center">
  <h3 className="text-2xl font-bold text-black mb-6">
    Storage Usage
  </h3>

  <CircularProgress value={storage?.storage_usage || 0} />

  <div className="mt-4 text-center">
  <p className="text-gray-800 font-semibold text-lg">
    Storage Utilization
  </p>

  <p className="text-gray-700">
  {100 - (storage?.storage_usage || 0)}% Remaining Capacity
</p>
</div>

</div>

            </div>

          </div>

        </div>  </div>
</div>


  );
}