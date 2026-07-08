import React from "react";
import { Sparkles, Plus, Rocket, X } from "lucide-react";

export default function OnboardingPage({
  templateSubjects,
  handleTemplateChange,
  removeTemplateSubject,
  addBlankTemplateSubject,
  toggleDay,
  activateDashboard,
  WEEK_DAYS,
}) {
  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between font-sans">
        <header className="px-6 pt-8 pb-6 bg-gradient-to-b from-violet-600/20 to-transparent rounded-b-3xl">
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-violet-600 rounded-xl shadow-lg shadow-violet-600/30">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-white">Setup Tracker</h1>
          </div>
          <p className="text-sm text-slate-400">Initialize your subjects. Enter current attendance if joining mid-semester.</p>
        </header>

        <main className="flex-1 p-5 overflow-y-auto space-y-4">
          {templateSubjects.map((sub, i) => (
            <div key={i} className="bg-slate-900/60 border border-slate-800 backdrop-blur-md p-5 rounded-2xl shadow-xl space-y-4 relative">
              <button onClick={() => removeTemplateSubject(i)} className="absolute top-4 right-4 text-slate-500 hover:text-rose-400 p-1 rounded-lg transition-colors">
                <X className="w-4 h-4" />
              </button>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-violet-400">Course Title</label>
                <input 
                  type="text" value={sub.name} placeholder="e.g. Computer Networks"
                  onChange={(e) => handleTemplateChange(i, 'name', e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-sm mt-1.5 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 transition-all text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Classes Attended</label>
                  <input 
                    type="number" min="0" placeholder="0" value={sub.attended} 
                    onChange={(e) => {
                      // Force the value to be at least 0. If they type "-5", Math.max(0, -5) turns it into 0 instantly!
                      const baseValue = parseInt(e.target.value, 10);
                      const sanitizedValue = isNaN(baseValue) ? 0 : Math.max(0, baseValue);
    
                      // Call your existing function that updates the state array
                      handleTemplateChange(i, 'attended', sanitizedValue)
                    }}
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-sm mt-1.5 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Total Sessions</label>
                  <input 
                    type="number" min="0" placeholder="0" value={sub.total} 
                    onChange={(e) => {
                      // Force the value to be at least 0. If they type "-5", Math.max(0, -5) turns it into 0 instantly!
                      const baseValue = parseInt(e.target.value, 10);
                      const sanitizedValue = isNaN(baseValue) ? 0 : Math.max(0, baseValue);
    
                      handleTemplateChange(i, 'total', sanitizedValue)
                    }}
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-2.5 text-sm mt-1.5 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500 text-white"
                  />
                </div>
              </div>
              {/* WEEKDAY SELECTOR */}
              <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Lecture Days
              </label>
              <div className="flex flex-wrap gap-2 mt-2">
              {WEEK_DAYS.map(day => {
                const selected = sub.days.includes(day);
                return (
                  <button
                    type="button"
                    key={day}
                    onClick={() => toggleDay(i, day)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    selected
                    ? "bg-violet-600 text-white shadow-lg"
                    : "bg-slate-900 border border-slate-700 text-slate-400 hover:border-violet-500"
                    }`}
                  >
                    {day.slice(0, 3)}
                  </button>
                );
              })}
              </div>
              </div>
              
            </div>
          ))}
          <button onClick={addBlankTemplateSubject} className="w-full bg-slate-900/40 border-2 border-dashed border-slate-800 text-slate-400 py-4 rounded-2xl text-sm font-semibold hover:border-violet-500 hover:text-violet-400 flex items-center justify-center gap-2 transition-all">
            <Plus className="w-4 h-4" /> Add Custom Field
          </button>
        </main>

        <footer className="p-5 bg-slate-950 border-t border-slate-900">
          <button onClick={activateDashboard} className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-violet-600/20 active:scale-[0.99] transition-all">
            <Rocket className="w-5 h-5" /> Launch Dashboard
          </button>
        </footer>
      </div>
  );
}