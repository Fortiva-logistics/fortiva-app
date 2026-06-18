"use client";

import { useState } from "react";
import Image from "next/image";
import { supabase } from "@/lib/supabase";

type Shipment = {
  id: string;
  tracking_number: string;
  status: string;
  origin: string;
  destination: string;
  current_location: string;
  estimated_delivery?: string | null;
  customer_name: string;
  description?: string | null;
  updated_at: string;
};

export default function TrackingPage() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [loading, setLoading] = useState(false);

  const handleTrack = async () => {
    if (!trackingNumber) return;

    setLoading(true);

    const { data, error } = await supabase
  .from("shipments")
  .select("*")
  .eq("tracking_number", trackingNumber.trim().toUpperCase());
  console.log("FOUND:", data)

console.log(data);
console.log(error);

console.log("TRACKING ENTERED:", trackingNumber);
console.log("DATA:", data);
console.log("ERROR:", error);

    if (error) {
  console.log("TRACK ERROR:", JSON.stringify(error, null, 2));

  setShipment(null);
  setLoading(false);
  return;
}

    setShipment(data?.[0] ?? null);
    setLoading(false);
  };

  const statusColor = (status: string) => {
    switch (status) {
      case "In Transit":
        return "#22c55e";
      case "Custom Hold":
        return "#ef4444";
      case "Delivered":
        return "#3b82f6";
      default:
        return "#94a3b8";
    }
  };

  return (
    <main className="min-h-screen bg-stone-200 px-6 py-10">
      <div className="max-w-7xl mx-auto">

        {/* Top Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div className="flex flex-col items-center">
            <Image
              src="/logo.png"
              alt="Fortiva Logistics"
              width={180}
              height={180}
              priority
            />

            <Image
              src="/hero3.jpeg"
              alt="Track Shipment"
              width={550}
              height={550}
              className="rounded-3xl mt-6 shadow-xl"
              priority
            />

            <h2 className="mt-6 text-3xl font-bold text-slate-900 text-center">
              Real-Time Shipment Tracking
            </h2>

            <p className="mt-3 text-slate-600 text-center max-w-md">
              Track your package from origin to destination with live shipment updates.
            </p>
          </div>

          {/* Right Side */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">

            <h1 className="text-4xl font-bold text-slate-900 mb-3">
              Track Your Shipment
            </h1>

            <p className="text-slate-600 mb-8">
              Enter your tracking number below to view shipment details.
            </p>

            <div>
              <label className="block text-base font-semibold text-slate-900 mb-2">
                Tracking Number
              </label>

              <input
                type="text"
                placeholder="Enter Tracking Number"
                value={trackingNumber}
                onChange={(e) => setTrackingNumber(e.target.value)}
                className="w-full border-2 border-slate-300 rounded-xl px-4 py-4 text-slate-900 mb-5 focus:outline-none focus:border-yellow-500"
              />

              <button
                onClick={handleTrack}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-slate-900 py-4 rounded-xl font-bold text-lg transition"
              >
                Track Shipment
              </button>
            </div>

            {loading && (
              <p className="mt-6 text-center text-slate-600">
                Loading shipment information...
              </p>
            )}
          </div>
        </div>

        {/* Results */}
        {shipment && (
          <div className="max-w-6xl mx-auto mt-12 grid md:grid-cols-2 gap-8 items-start">
            <div>
  <img
    src="/worldmap.png"
    alt="World Map"
    className="w-full rounded-3xl shadow-2xl"
  />
</div>
  <div className="p-8 md:p-12 flex justify-center">
    <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-700 rounded-3xl p-8 shadow-2xl">
            <h2 className="text-4xl font-bold text-white mb-6">
              {shipment.tracking_number}
            </h2>

            <div className="mb-6">
  <span className="font-semibold text-white">
    Status:
  </span>{" "}
  <span
    style={{
      backgroundColor: statusColor(shipment.status),
    }}
    className="px-3 py-1 rounded-lg font-bold text-white"
  >
    {shipment.status}
  </span>
</div>

<div className="grid md:grid-cols-2 gap-6 text-white">

  <p><strong>Customer:</strong> {shipment.customer_name}</p>

  <p><strong>Origin:</strong> {shipment.origin}</p>

  <p><strong>Current Location:</strong> {shipment.current_location}</p>

  <p><strong>Destination:</strong> {shipment.destination}</p>

  <p><strong>Description:</strong> {shipment.description || "-"}</p>

  <p>
    <strong>Estimated Delivery:</strong>{" "}
    {shipment.estimated_delivery
      ? new Date(shipment.estimated_delivery).toLocaleDateString()
      : "-"}
  </p>

  <p>
    <strong>Last Updated:</strong>{" "}
    {new Date(shipment.updated_at).toLocaleString()}
  </p>

</div>
                        </div>
          </div>
        </div>
        )}
      </div>
    </main>
  );
}