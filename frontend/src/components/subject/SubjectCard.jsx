import { Edit2, Save } from "lucide-react";

import AttendanceButton from "../common/AttendanceButton";
import SubjectHeader from "./SubjectHeader";
import SubjectProgress from "./SubjectProgress";
import SubjectPrediction from "./SubjectPrediction";

const WEEK_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function SubjectCard({
  subject,
  isManageMode,
  editingSubjectId,

  editName,
  setEditName,

  editAttended,
  setEditAttended,

  editTotal,
  setEditTotal,

  editDays,
  setEditDays,

  setEditingSubjectId,
  saveManualCorrection,

  handleDropSubject,
  calculateMetrics,
  handleAttendance,
}) {
  const m = calculateMetrics(subject.attended, subject.total);
  const score = parseFloat(m.current);

  const isEditing = editingSubjectId === subject._id;

  function toggleDay(day) {
    if (editDays.includes(day)) {
      setEditDays(editDays.filter((d) => d !== day));
    } else {
      setEditDays([...editDays, day]);
    }
  }

  return (
    <div className="bg-slate-900/50 border border-slate-800/80 rounded-2xl p-5 space-y-4 shadow-md backdrop-blur-sm">

      {/* Header */}
      <SubjectHeader
        subject={subject}
        score={score}
        m={m}
        isManageMode={isManageMode}
        handleDropSubject={handleDropSubject}
      />

      {/* Progress */}
      <SubjectProgress
        score={score}
        isEditing={isEditing}
      />

      {/* Manage Mode */}
      {isManageMode ? (
        <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">

          {isEditing ? (

            <div className="space-y-4">

              {/* Course Name */}

              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Course Title
                </label>

                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full mt-2 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-500"
                />
              </div>

              {/* Attendance */}

              <div className="grid grid-cols-2 gap-3">

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Attended
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={editAttended}
                    onFocus={(e) => e.target.select()}
                    onChange={(e) =>setEditAttended(e.target.value)}
                    className="w-full mt-2 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-violet-500"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Total
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={editTotal}
                    onFocus={(e) => e.target.select()}
                    onChange={(e) =>setEditTotal(e.target.value)}
                    className="w-full mt-2 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-violet-500"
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

                    const selected = editDays.includes(day);

                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => toggleDay(day)}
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

              {/* Save */}

              <button
                onClick={() => saveManualCorrection(subject._id)}
                className="w-full bg-violet-600 hover:bg-violet-500 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>

            </div>

          ) : (

            <button
              onClick={() => {
                setEditingSubjectId(subject._id);

                setEditName(subject.name);
                setEditAttended(subject.attended.toString());
                setEditTotal(subject.total.toString());
                setEditDays([...subject.days]);
              }}
              className="w-full text-slate-400 hover:text-violet-400 text-xs font-semibold flex items-center justify-center gap-2 py-2 transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              Edit Subject
            </button>

          )}

        </div>

      ) : (

        <SubjectPrediction
          score={score}
          m={m}
        />

      )}

      {/* Attendance Buttons */}

      {!isManageMode && (

        <div className="grid grid-cols-2 gap-3">

          <AttendanceButton
            subjectId={subject._id}
            handleAttendance={handleAttendance}
          />

        </div>

      )}

    </div>
  );
}