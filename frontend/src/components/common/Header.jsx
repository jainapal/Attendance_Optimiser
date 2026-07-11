import { Menu,X } from "lucide-react";

export default function Header({
  menuOpen,
  setMenuOpen,
  isManageMode,
  setIsManageMode,
  setEditingSubjectId,

}) {
  return (
    <header className="bg-slate-900/80 backdrop-blur-md px-5 py-5 border-b border-slate-800/60 sticky top-0 z-20 flex justify-between items-center">

      <div>
        <h1 className="text-xl font-black text-white">
          Attendance Matrix
        </h1>

        <p className="text-xs text-slate-400">
          {isManageMode
            ? "🔧 Editing Active Timetable"
            : "Real-time Tracker Engine"}
        </p>
      </div>

      {isManageMode ? (
        <button onClick={() => {
          setIsManageMode(false);
          setEditingSubjectId(null);}}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 hover:bg-red-500/20 transition-all"
        >
          <X size={18} />
          Exit
       </button>
       ) : (
       <button onClick={() => setMenuOpen(!menuOpen)}
       className="p-3 rounded-xl bg-slate-800 border border-slate-700 text-white hover:bg-slate-700 transition-all"
       >
        {menuOpen ? (<X className="w-5 h-5" />) : (<Menu className="w-5 h-5" />)}
       </button>
      )}

    </header>
  );
}