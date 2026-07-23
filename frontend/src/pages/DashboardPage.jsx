
import Header from "../components/common/Header";
import NotificationBanner from "../components/dashboard/NotificationBanner";
import AggregateCard from "../components/dashboard/AggregateCard";
import TodaySchedule from "../components/dashboard/TodaySchedule";
import QuickAddSubject from "../components/manage/QuickAddSubject";
import SubjectList from "../components/subject/SubjectList";
import SideDrawer from "../components/navigation/SideDrawer";

export default function DashboardPage({
    menuOpen,
    setMenuOpen,
    currentPage,
    setCurrentPage,
    user,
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
    quickAddAttended,
    setQuickAddAttended,
    quickAddTotal,
    setQuickAddTotal,
    quickAddDays,
    setQuickAddDays,
    subjects,
    editingSubjectId,
    editName,
    setEditName,
    editAttended,
    editTotal,
    setEditAttended,
    setEditTotal,
    editDays,
    setEditDays,
    saveManualCorrection,
    handleDropSubject,
    calculateMetrics,
  }) {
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

        <div className="max-w-md lg:max-w-7xl mx-auto min-h-screen bg-slate-950 shadow-[0_0_40px_rgba(0,0,0,0.35)] text-slate-100 flex flex-col font-sans">
          <Header
            menuOpen={menuOpen}
            setMenuOpen={setMenuOpen}
            isManageMode={isManageMode}
            setIsManageMode={setIsManageMode}
            setEditingSubjectId={setEditingSubjectId}
          />
          <main className="flex-1 p-4 lg:p-8 space-y-4 overflow-y-auto pb-24">

          <div className="space-y-6">
            <NotificationBanner notification = {notification} />

            {!isManageMode && (
              <div className="grid lg:grid-cols-2 gap-6">
              <AggregateCard
              globalPercentage={globalPercentage}
              totalAttended={totalAttended}
              totalClasses={totalClasses}
              />

              <TodaySchedule 
              todayString={todayString} 
              todaysSubjects={todaysSubjects} 
              handleAttendance={handleAttendance}
            />

            </div>
            )}

              {isManageMode && (
               <QuickAddSubject
                quickAddName={quickAddName}
                setQuickAddName={setQuickAddName}
                quickAddAttended={quickAddAttended}
                setQuickAddAttended={setQuickAddAttended}
                quickAddTotal={quickAddTotal}
                setQuickAddTotal={setQuickAddTotal}
                quickAddDays={quickAddDays}
                setQuickAddDays={setQuickAddDays}

                handleQuickAddSubject={handleQuickAddSubject}
              />
              )}

              <SubjectList
               subjects={subjects}
               isManageMode={isManageMode}
               editingSubjectId={editingSubjectId}
               editName={editName}
               setEditName={setEditName}
               editAttended={editAttended}
               editTotal={editTotal}
               setEditAttended={setEditAttended}
               setEditTotal={setEditTotal}
               setEditingSubjectId={setEditingSubjectId}
               editDays={editDays}
               setEditDays={setEditDays}
               saveManualCorrection={saveManualCorrection}
               handleDropSubject={handleDropSubject}
               calculateMetrics={calculateMetrics}
               handleAttendance={handleAttendance}
              />
          </div>

          </main>
        </div>
      </>

    );
  }




