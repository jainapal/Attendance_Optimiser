import React from "react";

export default function NotificationBanner({ notification }) {
  return (
    <div
      className={`rounded-2xl p-4 text-sm font-medium border ${
        notification.type === "success"
          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300"
          : notification.type === "warning"
          ? "bg-amber-500/10 border-amber-500/20 text-amber-300"
          : "bg-rose-500/10 border-rose-500/20 text-rose-300"
      }`}
    >
      {notification.message}
    </div>
  );
}