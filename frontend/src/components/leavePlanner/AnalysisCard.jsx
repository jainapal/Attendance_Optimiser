export default function AnalysisCard({ analysis,targetAttendance }) {
    if (!analysis) return null;

    
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 mt-6 shadow-xl">
  
        {/* Heading */}
        <h2 className="text-xl font-bold text-white">
          Leave Analysis
        </h2>
  
        {/* Safe / Unsafe Banner */}
        <div
          className={`mt-4 rounded-xl p-4 ${
            analysis.safety.safe
              ? "bg-green-500/10 border border-green-500/30"
              : "bg-red-500/10 border border-red-500/30"
          }`}
        >
          <p
            className={`font-bold ${
              analysis.safety.safe
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            {analysis.safety.safe
              ? "✅ Leave Approved"
              : "⚠ Attendance Risk"}
          </p>
  
          <p className="text-sm text-slate-300 mt-1">
            {analysis.safety.safe
              ? "You can take this leave without falling below your target."
              : "Some subjects will fall below your target attendance."}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-5">
           {/* Leave Summary */}
        <div className="mt-6 bg-slate-950 border border-slate-800 rounded-xl p-4">
          <h3 className="text-lg font-bold mb-4">Leave Summary</h3>

          <div className="flex justify-between mb-2">
            <span className="text-slate-400">Requested Leave</span>
            <span className="font-semibold">{analysis.requestedLeaveDays} days</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-slate-400">Maximum Safe Leave</span>
            <span className="font-semibold text-green-400">{analysis.maxSafeLeave} days</span>
          </div>
          {analysis.requestedLeaveDays > analysis.maxSafeLeave ? (
            <p className="text-red-400 mt-4 font-medium">
              Your planned leave exceeds the safe limit by{" "}
              {analysis.requestedLeaveDays - analysis.maxSafeLeave} day(s).
            </p>
            ) : (
            <p className="text-green-400 mt-4 font-medium">
              You can extend your leave by{" "}
              {analysis.maxSafeLeave - analysis.requestedLeaveDays} more day(s).
            </p>
          )}
        </div>

        {/* Overall Attendance */}
        <div className="mt-6 bg-slate-950 rounded-xl p-4 border border-slate-800">
          <p className="text-sm text-slate-400">
            Projected Overall Attendance
          </p>
  
          <p className="text-4xl font-black text-violet-400 mt-1">
            {analysis.overall.overallPercentage}%
          </p>
        </div>
        </div>
  
        {/* Subject Breakdown */}
        <div className="mt-6">
          <h3 className="font-semibold text-white mb-3">
            Subject-wise Impact
          </h3>
  
          <div className="space-y-3">
            {analysis.projectedSubjects.map((subject) => {
             const recovery = analysis.recoveryPlan.find(
                (item) => item._id === subject._id
              );

              return (
            <div key={subject._id} className="space-y-2">
              <div className="flex justify-between items-center bg-slate-950 border border-slate-800 rounded-xl px-4 py-3">
                <div>
                  <p className="font-medium text-white">{subject.name}</p>
                  <p className="text-xs text-slate-400">Missed Classes: {subject.missedClasses}</p>
                </div>
  
                <span
                  className={`font-bold ${
                    subject.projectedPercentage >= targetAttendance
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {subject.projectedPercentage}%
                </span>
              </div>
    
              {recovery && (
                <div className="mt-3 rounded-lg bg-violet-500/10 border border-violet-500/20 p-3">
                  <p className="text-sm text-violet-300 font-medium">
                    Recovery Plan
                 </p>

                <p className="text-sm text-slate-300 mt-1">
                  After your leave ends, attend the next{" "}
                  <span className="font-bold text-white">
                  {recovery.requiredRecoveryClasses}
                  </span>{" "}
                  consecutive{" "}
                  <span className="font-semibold text-white">
                  {subject.name}
                  </span>{" "}
                  classes to recover your attendance.
               </p>
                </div>
              )}
           </div>
            );
          })}
          </div>
        </div>
      </div>
    );
  }