import React from "react";
import Header from "../components/common/Header";
import NotificationBanner from "../components/dashboard/NotificationBanner";
import AggregateCard from "../components/dashboard/AggregateCard";
import TodaySchedule from "../components/dashboard/TodaySchedule";
import QuickAddSubject from "../components/manage/QuickAddSubject";
import SubjectList from "../components/subject/SubjectList";

export default function DashboardPage({
    isManageMode,
    setIsManageMode,
    setEditingSubjectId,
    handleLogout,
    overall,
    notification,
    globalPercentage,
    totalAttended,
    totalClasses,
    todayString,
    todaysSubjects,
    handleAttendance,
    quickAddName,
    setQuickAddName,
    handleQuickAddSubject,
    subjects,
    editingSubjectId,
    editAttended,
    editTotal,
    setEditAttended,
    setEditTotal,
    saveManualCorrection,
    handleDropSubject,
    calculateMetrics,
  }) {
    return (
        <div className="max-w-md mx-auto min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
          <Header
            isManageMode={isManageMode}
            setIsManageMode={setIsManageMode}
            setEditingSubjectId={setEditingSubjectId}
            handleLogout={handleLogout}
          />
          <main className="flex-1 p-4 space-y-4 overflow-y-auto pb-24">

          <NotificationBanner notification = {notification} />

            {!isManageMode && (
            <AggregateCard
            globalPercentage={globalPercentage}
            totalAttended={totalAttended}
            totalClasses={totalClasses}
            />
            )}

            <TodaySchedule 
            todayString={todayString} 
            todaysSubjects={todaysSubjects} 
            handleAttendance={handleAttendance}
            />

            {/* IN-LINE QUICK ADD COURSE FORM */}
            {isManageMode && (
               <QuickAddSubject
                quickAddName={quickAddName}
                setQuickAddName={setQuickAddName}
                handleQuickAddSubject={handleQuickAddSubject}
              />
            )}

            {/* SUBJECT MAP LOOPS */}
            <SubjectList
               subjects={subjects}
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

          </main>
        </div>

      );
  }