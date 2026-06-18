"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

import { useSearchParams } from "next/navigation";

type Message = {
  id: string;
  message: string;
  sender_role: string;
  created_at: string;
  is_read: boolean;
  image_url?: string | null;
};
export default function AdminChatPage() {
  const searchParams = useSearchParams();
  const ticketId = searchParams.get("id");

  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchMessages = async (id: string) => {
    const { data } = await supabase
      .from("support_messages")
      .select("*")
      .eq("ticket_id", id)
      .order("created_at", { ascending: true });

    setMessages(data || []);
  };

  const markAsRead = async (id: string) => {
    await supabase
      .from("support_messages")
      .update({ is_read: true })
      .eq("ticket_id", id)
      .neq("sender_role", "admin");
  };

  const sendMessage = async () => {
    if (!ticketId || !text.trim()) return;

    setLoading(true);

    await supabase.from("support_messages").insert({
      ticket_id: ticketId,
      sender_role: "admin",
      message: text,
      is_read: false,
    });

    setText("");
    setLoading(false);

  };

  useEffect(() => {
    if (!ticketId) return;

    fetchMessages(ticketId);
    markAsRead(ticketId);

    const channel = supabase
      .channel(`chat-${ticketId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "support_messages",
          filter: `ticket_id=eq.${ticketId}`,
        },
        (payload) => {
          setMessages((prev) => {
  const exists = prev.some((m) => m.id === (payload.new as Message).id);
  if (exists) return prev;
  return [...prev, payload.new as Message];
});
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [ticketId]);

  return (
  <div className="flex flex-col h-screen bg-slate-950 text-white">

    {/* HEADER */}
    <div className="p-4 border-b border-slate-800 font-bold">
      Admin Support Chat
    </div>

    {/* MESSAGES */}
    <div className="flex-1 overflow-y-auto p-4 space-y-3">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`p-3 max-w-[70%] rounded-2xl ${
            msg.sender_role === "admin"
              ? "bg-green-600 ml-auto"
              : "bg-slate-800"
          }`}
        >
          {msg.message}

          {msg.image_url && (
            <img
              src={msg.image_url}
              className="mt-2 rounded-lg max-w-[250px]"
            />
          )}
        </div>
      ))}
    </div>

    {/* INPUT AREA */}
    <div className="p-4 border-t border-slate-800 space-y-3">

      {/* IMAGE UPLOAD */}
      <input
        type="file"
        accept="image/*"
        onChange={async (e) => {
  const file = e.target.files?.[0];
  if (!file || !ticketId) return;

  const fileName = `${Date.now()}-${file.name}`;

  const { data: uploadData, error: uploadError } = await supabase.storage
    .from("chat-images")
    .upload(fileName, file);

  console.log("UPLOAD DATA:", uploadData);
  console.log("UPLOAD ERROR:", uploadError);

  if (uploadError) {
    alert(JSON.stringify(uploadError));
    return;
  }

  const { data: publicUrlData } = supabase.storage
    .from("chat-images")
    .getPublicUrl(fileName);

  await supabase.from("support_messages").insert({
    ticket_id: ticketId,
    sender_role: "admin",
    message: "",
    image_url: publicUrlData.publicUrl,
    is_read: false,
  });

}}
        className="text-white"
      />

      {/* TEXT + SEND */}
      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 p-3 bg-slate-800 rounded-xl"
          placeholder="Reply..."
        />

        <button
          onClick={sendMessage}
          className="bg-green-600 px-5 rounded-xl"
        >
          Send
        </button>
      </div>

    </div>

  </div>
);
}