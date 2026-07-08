import React from "react";
import SubjectCard from "./SubjectCard";

export default function SubjectList({
  subjects,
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
  return (
    <>
      {subjects.map((subject) => (
        <SubjectCard
          key={subject._id}
          subject={subject}
          isManageMode={isManageMode}
          editingSubjectId={editingSubjectId}
          editAttended={editAttended}
          editTotal={editTotal}
          setEditAttended={setEditAttended}
          setEditTotal={setEditTotal}
          setEditingSubjectId={setEditingSubjectId}
          saveManualCorrection={saveManualCorrection}
          handleDropSubject={handleDropSubject}
          calculateMetrics={calculateMetrics}
          handleAttendance={handleAttendance}
        />
      ))}
    </>
  );
}