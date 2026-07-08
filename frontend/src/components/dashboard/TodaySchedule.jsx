import React from "react";
import AttendanceButton from "../common/AttendanceButton";

export default function TodaySchedule({
  todayString,
  todaysSubjects,
  handleAttendance,
}) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">

      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold">
          Today's Lectures ({todayString})
        </h3>

        <span className="bg-violet-600 text-xs px-3 py-1 rounded-full">
          Live
        </span>
      </div>

      {todaysSubjects.length === 0 ? (
        <p className="text-slate-400 text-sm">
          No lectures scheduled today.
        </p>
      ) : (
        todaysSubjects.map(subject => (
          <div
            key={subject._id}
            className="bg-slate-950 rounded-xl p-4 flex justify-between items-center"
          >
            <div>
              <h4 className="font-semibold">
                {subject.name}
              </h4>

              <p className="text-xs text-slate-400">
                {subject.attended}/{subject.total} attended
              </p>
            </div>

            <AttendanceButton 
              subjectId={subject._id} 
              handleAttendance={handleAttendance}
              compact={true} 
            />

          </div>
        ))
      )}

    </div>
  );
}