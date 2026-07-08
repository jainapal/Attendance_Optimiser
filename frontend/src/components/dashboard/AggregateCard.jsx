import React from "react";
import { Flame } from "lucide-react";

export default function AggregateCard({
  globalPercentage,
  totalAttended,
  totalClasses,
}) {
  return (
    <div className="bg-gradient-to-br from-violet-600 to-indigo-700 text-white rounded-3xl p-6 shadow-xl shadow-indigo-950/40 space-y-4">

      <div className="flex justify-between items-center">
        <span className="text-[10px] font-bold uppercase tracking-widest text-violet-200 bg-white/10 px-2 py-0.5 rounded-md">
          Aggregate Score
        </span>

        <div className="flex items-center gap-1 text-white text-[11px] font-bold">
          <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400 animate-pulse" />
          Min Target 75%
        </div>
      </div>

      <div className="flex items-baseline gap-2">
        <span className="text-5xl font-black tracking-tight">
          {globalPercentage}%
        </span>

        <span className="text-xs text-violet-200 opacity-80">
          overall average
        </span>
      </div>

      <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
        <div
          className="h-full bg-white rounded-full transition-all duration-500"
          style={{ width: `${globalPercentage}%` }}
        ></div>
      </div>

      <p className="text-xs text-violet-100/90 leading-relaxed font-medium">
        You logged into{" "}
        <span className="font-bold text-white">
          {totalAttended}
        </span>{" "}
        out of{" "}
        <span className="font-bold text-white">
          {totalClasses}
        </span>{" "}
        total college lecture sessions.
      </p>

    </div>
  );
}