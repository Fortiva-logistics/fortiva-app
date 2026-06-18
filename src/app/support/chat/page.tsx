"use client";

import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { useSearchParams } from "next/navigation";

type Message = {
  id: string;
  message: string | null;
  sender_role: string;
  created_at: string;
  file_url?: string | null;
  file_type?: string | null;
  image_url?: string | null; // 🔥 fallback for old data
  is_read?: boolean;
};

export default function ChatPage() {
  const searchParams = useSearchParams();
  const ticketId = searchParams.get("id");

  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [uploading, setUploading] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // ---------------- FETCH ----------------
  const fetchMessages = async (id: string) => {
    const { data } = await supabase
      .from("support_messages")
      .select("*")
      .eq("ticket_id", id)
      .order("created_at", { ascending: true });

    setMessages((data as Message[]) || []);
    setTimeout(scrollToBottom, 100);
  };

  // ---------------- MARK SEEN ----------------
  const markAsSeen = async (id: string) => {
    await supabase
      .from("support_messages")
      .update({ is_read: true })
      .eq("ticket_id", id)
      .eq("sender_role", "admin");
  };

  // ---------------- INIT ----------------
  useEffect(() => {
    if (!ticketId) return;

    const init = async () => {
      await fetchMessages(ticketId);
      await markAsSeen(ticketId);
    };

    init();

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
          const newMsg = payload.new as Message;

          setMessages((prev) => {
            if (prev.some((m) => m.id === newMsg.id)) return prev;
            return [...prev, newMsg];
          });

          setTimeout(scrollToBottom, 50);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [ticketId]);

  // ---------------- SEND MESSAGE ----------------
  const sendMessage = async () => {
  if (!ticketId || !text.trim()) return;

  const messageText = text;
  setText("");

  const { data: auth } = await supabase.auth.getUser();
  const userId = auth?.user?.id;

  if (!userId) {
    console.error("No user logged in");
    return;
  }

  const { data, error } = await supabase
    .from("support_messages")
    .insert({
      ticket_id: ticketId,
      sender_id: userId,
      sender_role: "user",
      message: messageText,
      file_url: null,
      file_type: null,
    })
    .select()
    .single();

  if (error) {
    console.error("SEND FAILED:", error.message);
    return;
  }

  if (data) {
    setMessages((prev) => [...prev, data]);
  }
};
  // ---------------- FILE UPLOAD ----------------
  const uploadFile = async (file: File) => {
    if (!ticketId) return;

    setUploading(true);

    const filePath = `${ticketId}/${Date.now()}-${file.name}`;

    const { error } = await supabase.storage
      .from("chat-files")
      .upload(filePath, file);

    if (error) {
      console.log(error);
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage
      .from("chat-files")
      .getPublicUrl(filePath);

    const { data: auth } = await supabase.auth.getUser();

await supabase.from("support_messages").insert({
  ticket_id: ticketId,
  sender_id: auth?.user?.id ?? null,
  sender_role: "user",
  message: null,
  file_url: urlData.publicUrl,
  file_type: file.type,
});

// 🔥 instantly show message (DO NOT depend on DB response)
setMessages((prev) => [
  ...prev,
  {
    id: crypto.randomUUID(),
    message: null,
    sender_role: "user",
    created_at: new Date().toISOString(),
    file_url: urlData.publicUrl,
    file_type: file.type,
    is_read: false,
  },
]);

    setUploading(false);
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-white">

      {/* HEADER */}
      <div className="p-4 border-b border-slate-800 font-bold">
        Support Chat
      </div>

      {/* MESSAGES */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">

        {messages.map((msg) => {
          const isUser = msg.sender_role === "user";

          const imageSrc =
            msg.file_url ||
            (msg as any).image_url; // 🔥 fallback support

          return (
            <div
              key={msg.id}
              className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[70%] p-3 rounded-2xl text-sm space-y-2 ${
                  isUser ? "bg-blue-600" : "bg-slate-800"
                }`}
              >

                {msg.message && <div>{msg.message}</div>}

                {/* IMAGE FIX */}
                {imageSrc && (
                  <img
                    src={imageSrc}
                    className="rounded-lg max-w-[250px] max-h-[250px] object-cover"
                  />
                )}

                {/* FILE */}
                {msg.file_url &&
                  msg.file_type &&
                  !msg.file_type.startsWith("image") && (
                    <a
                      href={msg.file_url}
                      target="_blank"
                      className="underline text-xs"
                    >
                      📎 Download file
                    </a>
                  )}

                <div className="text-[10px] opacity-60 flex justify-between">
                  <span>
                    {new Date(msg.created_at).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>

                  {isUser && (
                    <span>{msg.is_read ? "✔✔ Seen" : "✔ Sent"}</span>
                  )}
                </div>

              </div>
            </div>
          );
        })}

        <div ref={bottomRef} />
      </div>

      {/* INPUT */}
      <div className="p-4 border-t border-slate-800 flex gap-2 items-center">

        <label className="cursor-pointer text-xl px-3">
          📎
          <input type="file" hidden onChange={handleFile} />
        </label>

        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type message..."
          className="flex-1 p-3 rounded-xl bg-slate-800 outline-none"
        />

        <button
          onClick={sendMessage}
          className="bg-blue-600 px-5 py-3 rounded-xl font-bold"
        >
          Send
        </button>

        {uploading && (
          <span className="text-xs text-gray-400">Uploading...</span>
        )}
      </div>

    </div>
  );
}  