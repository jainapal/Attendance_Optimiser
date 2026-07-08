import React from "react";

export default function AttendanceButton({
  subjectId,
  handleAttendance,
  compact = false,
}) {
  return (
    <div className="flex gap-2">
      <button
        onClick={() => handleAttendance(subjectId, "attend")}
        className={`${
          compact
            ? "bg-green-600 px-3 py-2 text-xs"
            : "bg-slate-800 hover:bg-emerald-500/10 border border-slate-700/60 hover:border-emerald-500/30 text-slate-200 hover:text-emerald-400 py-3 flex-1 text-xs font-bold"
        } rounded-xl transition-all active:scale-[0.98]`}
      >
        Present
      </button>

      <button
        onClick={() => handleAttendance(subjectId, "miss")}
        className={`${
          compact
            ? "bg-red-600 px-3 py-2 text-xs"
            : "bg-slate-800 hover:bg-rose-500/10 border border-slate-700/60 hover:border-rose-500/30 text-slate-200 hover:text-rose-400 py-3 flex-1 text-xs font-bold"
        } rounded-xl transition-all active:scale-[0.98]`}
      >
        Miss
      </button>
    </div>
  );
}