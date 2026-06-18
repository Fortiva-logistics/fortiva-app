"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function SupportPage() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [tickets, setTickets] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const router = useRouter();

  const fetchTickets = async () => {
    const { data: authData } = await supabase.auth.getUser();
    if (!authData.user) return;

    const { data: ticketsData, error: ticketError } = await supabase
      .from("support_tickets")
      .select("*")
      .eq("user_id", authData.user.id)
      .order("created_at", { ascending: false });

    if (ticketError) {
      console.log(ticketError);
      return;
    }

    const { data: messages } = await supabase
      .from("support_messages")
      .select("ticket_id, sender_role, is_read");

    const unread =
      (messages || []).filter(
        (m) => m.sender_role === "admin" && m.is_read === false
      );

    const countMap: Record<string, number> = {};

    unread.forEach((m) => {
      countMap[m.ticket_id] = (countMap[m.ticket_id] || 0) + 1;
    });

    const enriched = (ticketsData || []).map((t) => ({
      ...t,
      unread_count: countMap[t.id] || 0,
    }));

    setTickets(enriched);

    setUnreadCount(
      Object.values(countMap).reduce((a, b) => a + b, 0)
    );
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const submitTicket = async () => {
    const { data: authData } = await supabase.auth.getUser();
    if (!authData.user) return;

    const { data: ticket, error } = await supabase
      .from("support_tickets")
      .insert({
        user_id: authData.user.id,
        subject: subject || "Support Request",
        status: "Open",
      })
      .select()
      .single();

    if (error) {
      console.log(error);
      return;
    }

    await supabase.from("support_messages").insert({
      ticket_id: ticket.id,
      sender_role: "customer",
      message,
      is_read: false,
    });

    setSubject("");
    setMessage("");
    setSuccess(true);

    fetchTickets();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black p-10">
      <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

        <div className="flex items-center gap-3 mb-6">
          <h1 className="text-4xl font-bold text-white">
            Support Center
          </h1>

          {unreadCount > 0 && (
            <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              {unreadCount}
            </div>
          )}
        </div>

        <div className="space-y-6">

          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject"
            className="w-full p-4 rounded-2xl bg-white/10 text-white border border-white/10"
          />

          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Message"
            rows={5}
            className="w-full p-4 rounded-2xl bg-white/10 text-white border border-white/10"
          />

          <button
            onClick={submitTicket}
            className="bg-blue-600 px-6 py-4 rounded-2xl font-bold text-white"
          >
            Submit Ticket
          </button>

          {success && (
            <p className="text-green-400">
              Ticket submitted successfully
            </p>
          )}
        </div>

        <div className="mt-10">
          <h2 className="text-white text-2xl mb-4">
            Your Tickets
          </h2>

          <div className="space-y-3">
            {tickets.map((ticket) => (
              <div
                key={ticket.id}
                onClick={() =>
                  router.push(`/support/chat?id=${ticket.id}`)
                }
                className="p-4 bg-white/10 border border-white/10 rounded-2xl cursor-pointer"
              >
                <div className="flex justify-between">
                  <p className="text-white">{ticket.subject}</p>

                  {ticket.unread_count > 0 && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      {ticket.unread_count}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}