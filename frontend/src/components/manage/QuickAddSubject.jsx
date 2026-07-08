import React from "react";

export default function QuickAddSubject({
  quickAddName,
  setQuickAddName,
  handleQuickAddSubject,
}) {
  return (
    <form
      onSubmit={handleQuickAddSubject}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-xl"
    >
      <label className="text-xs font-bold text-slate-300 block uppercase tracking-wider">
        Add Single Subject Mid-Semester
      </label>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter course name..."
          value={quickAddName}
          onChange={(e) => setQuickAddName(e.target.value)}
          className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-violet-500 text-white"
        />

        <button
          type="submit"
          className="bg-violet-600 hover:bg-violet-500 text-white px-5 rounded-xl font-bold text-sm transition-colors shadow-lg shadow-violet-600/20"
        >
          Add
        </button>
      </div>
    </form>
  );
}