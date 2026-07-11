
import { Plus } from "lucide-react";

const WEEK_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function QuickAddSubject({
  quickAddName,
  setQuickAddName,

  quickAddAttended,
  setQuickAddAttended,

  quickAddTotal,
  setQuickAddTotal,

  quickAddDays,
  setQuickAddDays,

  handleQuickAddSubject,
}) {
  function toggleDay(day) {
    if (quickAddDays.includes(day)) {
      setQuickAddDays(
        quickAddDays.filter((d) => d !== day)
      );
    } else {
      setQuickAddDays([...quickAddDays, day]);
    }
  }

  return (
    <form
      onSubmit={handleQuickAddSubject}
      className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-5 shadow-xl"
    >
      <label className="text-xs font-bold uppercase tracking-wider text-violet-400">
        Add Single Subject Mid-Semester
      </label>

      {/* Subject Name */}

      <div>
        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Course Title
        </label>

        <input
          type="text"
          value={quickAddName}
          placeholder="e.g. Computer Networks"
          onChange={(e) =>
            setQuickAddName(e.target.value)
          }
          className="w-full mt-2 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:border-violet-500 focus:outline-none"
        />
      </div>

      {/* Attended / Total */}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Classes Attended
          </label>

          <input
            type="number"
            min="0"
            value={quickAddAttended}
            onChange={(e) =>
              setQuickAddAttended(
                Math.max(
                  0,
                  Number(e.target.value)
                )
              )
            }
            className="w-full mt-2 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white"
          />
        </div>

        <div>
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Total Sessions
          </label>

          <input
            type="number"
            min="0"
            value={quickAddTotal}
            onChange={(e) =>
              setQuickAddTotal(
                Math.max(
                  0,
                  Number(e.target.value)
                )
              )
            }
            className="w-full mt-2 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white"
          />
        </div>
      </div>

      {/* Lecture Days */}

      <div>
        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Lecture Days
        </label>

        <div className="flex flex-wrap gap-2 mt-2">
          {WEEK_DAYS.map((day) => {
            const selected =
              quickAddDays.includes(day);

            return (
              <button
                key={day}
                type="button"
                onClick={() => toggleDay(day)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                  selected
                    ? "bg-violet-600 text-white shadow-lg"
                    : "bg-slate-950 border border-slate-700 text-slate-400 hover:border-violet-500"
                }`}
              >
                {day.slice(0, 3)}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 
        hover:to-indigo-500 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-violet-600/20"
      >
        <Plus className="w-4 h-4" />

        Add Subject
      </button>
    </form>
  );
}