import { useState } from "react";
import { analyzeLeave } from "../utils/leavePlanner";
import AnalysisCard from "../components/leavePlanner/AnalysisCard";
import { getEndDateFromLeaveDays, countCollegeLeaveDays } from "../utils/leaveDays";
import { calculateMaximumSafeLeave } from "../utils/maxSafeLeave";
import Header from "../components/common/Header";
import SideDrawer from "../components/navigation/SideDrawer";

export default function LeavePlanner({ 
  subjects,
  currentPage,
  setCurrentPage,
  menuOpen,
  setMenuOpen,
  user,
  isManageMode,
  setIsManageMode,
  setEditingSubjectId,
  handleLogout,
}) {
  const [mode, setMode] = useState("dates");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [daysRequested, setDaysRequested] = useState("");
  const [targetAttendance, setTargetAttendance] = useState(75);
  const [analysis, setAnalysis] = useState(null);

  const handleAnalyze = () => {
    let actualStart = startDate;
    let actualEnd = endDate;

    if (mode === "dates") {
      if (!startDate || !endDate) {
        alert("Please select both dates.");
        return;
      }
    } 
    else {
      if (!startDate) {
        alert("Please select a start date.");
        return;
      }
      if (!daysRequested) {
        alert("Enter leave days.");
        return;
      }
  
      actualEnd = getEndDateFromLeaveDays(
        startDate,
        daysRequested
      );
    }
  
    const result = analyzeLeave(
      subjects,
      actualStart,
      actualEnd,
      targetAttendance
    );
    const maxSafeLeave = calculateMaximumSafeLeave(
    subjects,
    actualStart,
    targetAttendance
  );
  result.maxSafeLeave = maxSafeLeave;

  result.requestedLeaveDays = mode === "days"? Number(daysRequested):countCollegeLeaveDays(actualStart, actualEnd);

  setAnalysis(result);
};

const changeMode = (newMode) => {
  setMode(newMode);

  setStartDate("");
  setEndDate("");
  setDaysRequested("");
  setAnalysis(null);
};
  

  return (
    <>
    <SideDrawer
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          isManageMode={isManageMode}
          setIsManageMode={setIsManageMode}
          setEditingSubjectId={setEditingSubjectId}
          handleLogout={handleLogout}
          user={user}
    /> 

    
      

    <div className="max-w-md lg:max-w-5xl mx-auto min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
    <Header
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        isManageMode={false}
        setIsManageMode={setIsManageMode}
        setEditingSubjectId={setEditingSubjectId}
    />
    <div className="px-4 pt-5 pb-6">
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-5 shadow-md lg:p-8">
    <main className="px-4 pb-6 pt-1">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-8">🛡 Safe Leave Planner</h1>
        <p className="text-sm text-slate-400 mt-2">
          Plan your leave while staying above your attendance target.
        </p>
      </div>

      {/* Mode Selection */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        <button
          onClick={() => changeMode("dates")}
          className={`rounded-xl py-3 text-sm font-semibold transition
            ${mode==="dates"
              ?"bg-violet-600 text-white shadow-lg shadow-violet-600/20"
              :"bg-slate-800 border border-slate-700 text-slate-400"
            }`}
        >
          📅 Date Range
        </button>
        <button
        onClick={() => changeMode("days")}
        className={`rounded-xl py-3 text-sm font-semibold transition
          ${mode==="days"
            ?"bg-violet-600 text-white shadow-lg shadow-violet-600/20"
            :"bg-slate-800 border border-slate-700 text-slate-400"
          }`}
        >
          📆 Leave Days
        </button>
      </div>

      {mode === "dates" ? (
        <div className="lg:grid lg:grid-cols-2 gap-6 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full block mt-2 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full block mt-2 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3"
            />
          </div>
        </div>
      ) : (
        <div>
          <div className="lg:grid lg:grid-cols-2 gap-6 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Start Date</label>
              <input
              type="date"
              value={startDate}
              onChange={(e)=>setStartDate(e.target.value)}
              className="w-full block mt-2 bg-slate-900 border border-slate-700 rounded-xl py-3 px-4"
              />
           </div>
           <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Number of Leave Days</label>
            <input
            type="number"
            min="1"
            value={daysRequested}
            onChange={(e)=>setDaysRequested(e.target.value)}
            className=" w-full block mt-2 bg-slate-900 border border-slate-700 rounded-xl py-3 px-4"
            />
          </div>
        </div>
          
        </div>
      )}

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 mt-4">
          Target Attendance (%)</label>
        <input 
          type="number"
          min="0"
          max="100"
          value={targetAttendance}
          onChange={(e) =>setTargetAttendance(Number(e.target.value))}
          className=" w-full block mt-2 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3"
        />
      </div>

      <button 
        onClick={handleAnalyze} 
        className="w-full mt-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-violet-600 to-violet-800
        hover:from-violet-500 hover:to-indigo-500 transition-all duration-300 shadow-lg shadow-violet-700/30 active:scale-[0.98]"
      >
        Analyze Leave
      </button>
      <AnalysisCard
        analysis={analysis}
        targetAttendance={targetAttendance}
      />
    </main>
    </div>
    </div>
    </div>
    </>
  );
}