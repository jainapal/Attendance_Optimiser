import React from "react";
import {
  Trash2,
  Edit2,
  Save,
  CheckCircle2,
  XCircle,
  AlertCircle,
  BookOpen,
} from "lucide-react";

import AttendanceButton from "../common/AttendanceButton";
import SubjectHeader from "./SubjectHeader";
import SubjectProgress from "./SubjectProgress"
import SubjectPrediction from "./SubjectPrediction"


export default function SubjectCard({
    subject,
    isManageMode,
    editingSubjectId,
    editAttended,
    editTotal,
    setEditAttended,
    setEditTotal,
    setEditingSubjectId,
    saveManualCorrection,
    handleDropSubject,
    calculateMetrics,
    handleAttendance,
  }) {
  
    const m = calculateMetrics(subject.attended, subject.total);
    const score = parseFloat(m.current);
    const isEditing = editingSubjectId === subject._id;
  
    return (
        <div className="bg-slate-900/50 border border-slate-800/80 rounded-2xl p-5 space-y-4 shadow-md backdrop-blur-sm">
              
              {/* Row 1: Header metrics */}
              <SubjectHeader
                subject={subject}
                score={score}
                m={m}
                isManageMode={isManageMode}
                handleDropSubject={handleDropSubject}
              />

              {/* PROGRESS BAR */}
              <SubjectProgress
                score={score}
                isEditing={isEditing}
              />

              {/* Row 2: Recommendation Engine Alerts vs Manage Box */}
              {isManageMode ? (
                <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
                  {isEditing ? (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Attended</label>
                          <input type="number" value={editAttended} onChange={e => setEditAttended(e.target.value)} className="w-full bg-slate-900 border border-slate-800 p-2 rounded-xl text-sm mt-1 focus:outline-none focus:border-violet-500 text-white" />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total</label>
                          <input type="number" value={editTotal} onChange={e => setEditTotal(e.target.value)} className="w-full bg-slate-900 border border-slate-800 p-2 rounded-xl text-sm mt-1 focus:outline-none focus:border-violet-500 text-white" />
                        </div>
                      </div>
                      <button onClick={() => saveManualCorrection(subject._id)} className="w-full bg-slate-800 text-slate-200 text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5 font-bold border border-slate-700 hover:bg-slate-700 transition-colors">
                        <Save className="w-3.5 h-3.5" /> Overwrite Record
                      </button>
                    </div>
                  ) : (
                    <button 
                      onClick={() => { setEditingSubjectId(subject._id); setEditAttended(subject.attended); setEditTotal(subject.total); }}
                      className="w-full text-slate-400 hover:text-violet-400 text-xs font-semibold flex items-center justify-center gap-1.5 py-1.5 transition-colors"
                    >
                      <Edit2 className="w-3 h-3" /> Manually Correct Counts
                    </button>
                  )}
                </div>
              ) : (
                <SubjectPrediction
                  score={score}
                  m={m}
                />
              )}

              {/* Row 3: Live Quick Attendance Triggers */}
              {!isManageMode && (
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <AttendanceButton
                    subjectId={subject._id}
                    handleAttendance={handleAttendance}
                  />
                </div>
              )}

        </div>
  
    );
  
  }