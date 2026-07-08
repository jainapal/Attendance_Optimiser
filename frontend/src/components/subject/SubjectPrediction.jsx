import React from "react";
import {
  CheckCircle2,
  AlertCircle,
  XCircle,
} from "lucide-react";

export default function SubjectPrediction({ score, m }) {
  if (score >= 75) {
    if (m.canSkipToday) {
      return (
        <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-3.5 flex items-start gap-3 text-emerald-300 text-xs leading-relaxed">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />

          <div>
            <span className="font-extrabold text-emerald-400">
              Safe to skip today!
            </span>{" "}
            You can miss up to{" "}
            <span className="font-extrabold text-white bg-emerald-500/20 px-1.5 py-0.5 rounded">
              {m.maxConsecutiveSkips} classes
            </span>{" "}
            in a row safely.
          </div>
        </div>
      );
    }

    return (
      <div className="bg-amber-500/5 border border-amber-500/10 rounded-xl p-3.5 flex items-start gap-3 text-amber-300 text-xs leading-relaxed">
        <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />

        <div>
          <span className="font-extrabold text-amber-400">
            Borderline Status!
          </span>{" "}
          You are above water, but skipping today's class drops your record
          below 75%.
        </div>
      </div>
    );
  }

  return (
    <div className="bg-rose-500/5 border border-rose-500/10 rounded-xl p-3.5 flex items-start gap-3 text-rose-300 text-xs leading-relaxed">
      <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />

      <div>
        <span className="font-extrabold text-rose-400">
          Deficit Alert!
        </span>{" "}
        You must attend the next{" "}
        <span className="font-extrabold text-white bg-rose-500/20 px-1.5 py-0.5 rounded">
          {m.requiredStreak}
        </span>{" "}
        classes continuously.
      </div>
    </div>
  );
}