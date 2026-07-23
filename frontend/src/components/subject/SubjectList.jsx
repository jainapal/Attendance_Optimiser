import SubjectCard from "./SubjectCard";

export default function SubjectList({
  subjects,
  isManageMode,
  editingSubjectId,
  editName,
  setEditName,
  editAttended,
  editTotal,
  setEditAttended,
  setEditTotal,
  editDays,
  setEditDays,
  setEditingSubjectId,
  saveManualCorrection,
  handleDropSubject,
  calculateMetrics,
  handleAttendance,
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {subjects.map((subject) => (
        <SubjectCard
          key={subject._id}
          subject={subject}
          isManageMode={isManageMode}
          editingSubjectId={editingSubjectId}
          editName={editName}
          setEditName={setEditName}
          editAttended={editAttended}
          editTotal={editTotal}
          setEditAttended={setEditAttended}
          setEditTotal={setEditTotal}
          editDays={editDays}
          setEditDays={setEditDays}
          setEditingSubjectId={setEditingSubjectId}
          saveManualCorrection={saveManualCorrection}
          handleDropSubject={handleDropSubject}
          calculateMetrics={calculateMetrics}
          handleAttendance={handleAttendance}
        />
      ))}
    </div>
  );
}