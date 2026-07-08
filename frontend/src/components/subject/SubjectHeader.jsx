import React from "react";
import { Trash2, BookOpen } from "lucide-react";

export default function SubjectHeader({
  subject,
  score,
  m,
  isManageMode,
  handleDropSubject,
}) {
  return (
    <div className="flex justify-between items-start gap-4">

      <div className="flex items-start gap-3">

        <div
          className={`p-2.5 rounded-xl bg-slate-800 border mt-0.5 ${
            score >= 75
              ? "border-emerald-500/20 text-emerald-400"
              : "border-rose-500/20 text-rose-400"
          }`}
        >
          <BookOpen className="w-4 h-4" />
        </div>

        <div>
          <h3 className="font-bold text-white text-base leading-tight">
            {subject.name}
          </h3>

          <p className="text-xs text-slate-400 mt-1 font-medium">
            History: {subject.attended}/{subject.total} logged sessions
          </p>
        </div>

      </div>

      {isManageMode ? (
        <button
          onClick={() => handleDropSubject(subject._id)}
          className="p-2 text-slate-500 hover:text-rose-400 rounded-xl hover:bg-slate-800 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      ) : (
        <div
          className={`px-2.5 py-1 rounded-xl font-black text-xs border ${
            score >= 75
              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
              : "bg-rose-500/10 border-rose-500/20 text-rose-400"
          }`}
        >
          {m.current}%
        </div>
      )}
    </div>
  );
}