"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

type Ticket = {
  id: string;
  subject: string;
  status: string;
  created_at: string;
  user_id: string;
};

export default function AdminSupportPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const router = useRouter();

  const fetchTickets = async () => {
    const { data, error } = await supabase
      .from("support_tickets")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) setTickets(data || []);
  };

  useEffect(() => {
    fetchTickets();

    const channel = supabase
      .channel("admin-tickets")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "support_tickets",
        },
        () => fetchTickets()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 p-8">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-white mb-8">
          Support Tickets
        </h1>

        <div className="space-y-4">
          {tickets.length === 0 && (
            <p className="text-slate-400">
              No support tickets found.
            </p>
          )}

          {tickets.map((ticket) => (
            <div
              key={ticket.id}
              onClick={() =>
                router.push(`/admin/support/chat?id=${ticket.id}`)
              }
              className="bg-slate-900 border border-slate-800 p-5 rounded-2xl cursor-pointer"
            >
              <p className="text-white font-semibold">
                {ticket.subject}
              </p>

              <p className="text-slate-500 text-sm">
                {ticket.id}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}