"use client";

import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { User, MessageSquare, Settings, LogOut } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();

  const [replyCount, setReplyCount] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    loadReplies();
  }, []);

  async function loadReplies() {
    const { data: authData, error: authError } =
      await supabase.auth.getUser();

    if (authError || !authData?.user) return;

    const { data, error } = await supabase
      .from("support_messages")
      .select("id")
      .eq("sender_role", "admin")
      .eq("is_read", false);

    if (error) {
      console.log(error);
      return;
    }

    setReplyCount(data?.length || 0);
  }

  const menuItems = [
    {
      name: "Profile",
      icon: User,
      path: "/profile",
    },
    {
      name: "Support",
      icon: MessageSquare,
      path: "/support",
    },
    {
      name: "Settings",
      icon: Settings,
      path: "/settings",
    },
  ];

  return (
    <div
      className="h-screen bg-slate-900 text-white overflow-hidden flex flex-col border-r border-slate-700 transition-all duration-300"
      style={{ width: expanded ? "260px" : "80px" }}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      {/* PROFILE */}
      <div className="p-4 flex justify-center">
        <div className="w-12 h-12 rounded-full bg-yellow-500 flex items-center justify-center text-xl font-bold overflow-hidden">
          👤
        </div>
      </div>

      {/* MENU */}
      <div className="flex-1 mt-8 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              onClick={() => router.push(item.path)}
              className={`w-full flex items-center px-6 py-4 hover:bg-slate-800 transition ${
                pathname === item.path
                  ? "bg-slate-800 border-l-4 border-blue-500"
                  : ""
              }`}
            >
              <Icon size={22} className="flex-shrink-0" />

              <div
                className="flex items-center justify-between w-full whitespace-nowrap transition-all duration-300 ml-4"
                style={{
                  opacity: expanded ? 1 : 0,
                }}
              >
                <span>{item.name}</span>

                {item.name === "Support" && replyCount > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    {replyCount}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* LOGOUT */}
      <button
        onClick={async () => {
          await supabase.auth.signOut();
          router.push("/login");
        }}
        className="w-full flex items-center px-6 py-5 bg-red-700 hover:bg-red-600 transition"
      >
        <LogOut size={22} className="flex-shrink-0" />

        <span
          style={{
            opacity: expanded ? 1 : 0,
          }}
          className="ml-4 whitespace-nowrap transition-all duration-300"
        >
          Logout
        </span>
      </button>
    </div>
  );
}