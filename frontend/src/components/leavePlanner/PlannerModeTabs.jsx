export default function PlannerModeTabs({
    mode,
    setMode,
  }) {
    return (
      <div className="grid grid-cols-2 bg-slate-900 rounded-xl p-1">
  
        <button
          onClick={() => setMode("dates")}
          className={`py-3 rounded-lg transition ${
            mode === "dates"
              ? "bg-violet-600 text-white"
              : "text-slate-400"
          }`}
        >
          📅 Dates
        </button>
  
        <button
          onClick={() => setMode("days")}
          className={`py-3 rounded-lg transition ${
            mode === "days"
              ? "bg-violet-600 text-white"
              : "text-slate-400"
          }`}
        >
          🔢 Days
        </button>
  
      </div>
    );
  }