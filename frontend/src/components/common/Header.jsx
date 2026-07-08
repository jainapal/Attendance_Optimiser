import React from "react";
import { Settings, X } from "lucide-react";

export default function Header({
  isManageMode,
  setIsManageMode,
  setEditingSubjectId,
  handleLogout,
}) {
  return (
    <header className="bg-slate-900/80 backdrop-blur-md px-5 py-5 border-b border-slate-800/60 sticky top-0 z-20 flex justify-between items-center">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-black tracking-tight text-white">
            Attendance Matrix
          </h1>

          <button
            onClick={handleLogout}
            className="text-xs text-rose-400 font-bold hover:underline bg-slate-800 px-2 py-1 rounded-lg"
          >
            Logout
          </button>
        </div>

        <p className="text-xs text-slate-400 font-medium">
          {isManageMode
            ? "🔧 Editing Active Timetable"
            : "Real-time Tracker Engine"}
        </p>
      </div>

      <button
        onClick={() => {
          setIsManageMode(!isManageMode);
          setEditingSubjectId(null);
        }}
        className={`p-3 rounded-xl border transition-all duration-300 ${
          isManageMode
            ? "bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-600/30"
            : "bg-slate-800 border-slate-700/80 text-slate-300 hover:bg-slate-700"
        }`}
      >
        {isManageMode ? <X className="w-4 h-4" /> : <Settings className="w-4 h-4" />}
      </button>
    </header>
  );
}