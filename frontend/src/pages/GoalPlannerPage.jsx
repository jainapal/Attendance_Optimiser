import Header from "../components/common/Header";
import SideDrawer from "../components/navigation/SideDrawer";

export default function AnalyticsPage({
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

      <div className="max-w-md mx-auto min-h-screen bg-slate-950 shadow-[0_0_40px_rgba(0,0,0,0.35)] text-slate-100 flex flex-col font-sans">
        <Header
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
          isManageMode={false}
          setIsManageMode={setIsManageMode}
          setEditingSubjectId={setEditingSubjectId}
        />

        <main className="flex-1 flex items-center justify-center p-6">
          <div className="text-center">
            <div className="text-6xl mb-6">📊</div>

            <h1 className="text-3xl font-black text-white">
              Goal Planner
            </h1>

            <p className="mt-3 text-slate-400">
              This feature is under development.
            </p>

            <div className="mt-8 inline-block px-5 py-2 rounded-full bg-violet-600/15 border border-violet-500/30 text-violet-300 text-sm font-semibold">
              Coming Soon
            </div>
          </div>
        </main>
      </div>
    </>
  );
}