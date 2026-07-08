import React from "react";

export default function SubjectProgress({ score, isEditing }) {

  if (isEditing) return null;

  return (
    <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800/30">

      <div
        className={`h-full rounded-full transition-all duration-500 ${
          score >= 80
            ? "bg-emerald-500 shadow-md shadow-emerald-500/20"
            : score >= 75
            ? "bg-amber-500 shadow-md shadow-amber-500/20"
            : "bg-rose-500 shadow-md shadow-rose-500/20"
        }`}
        style={{ width: `${Math.min(score, 100)}%` }}
      />

    </div>
  );
}