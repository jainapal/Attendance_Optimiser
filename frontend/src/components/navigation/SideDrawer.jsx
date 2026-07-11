import {Home,Shield,Target,BarChart3,Settings,LogOut,X,} from "lucide-react";

export default function SideDrawer({
  menuOpen,
  setMenuOpen,
  currentPage,
  setCurrentPage,
  isManageMode,
  setIsManageMode,
  setEditingSubjectId,
  handleLogout,
  user,
}) {
  return (
    <>
      {/* Dark overlay */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 h-screen w-72 bg-slate-900 border-r border-slate-800 shadow-2xl z-50 transition-transform duration-300
        ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-slate-800">
          <div>
            <h2 className="text-xl font-black text-white">
              Attendance Matrix
            </h2>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-widest text-violet-400">
                Welcome Back
              </p>

              <p className="text-lg font-bold text-white mt-1">
                👋 {user?.name || "Student"}
              </p>

              <p className="text-xs text-slate-500 mt-1 break-all">
                {user?.email}
              </p>
            </div>
          </div>

          <button
            onClick={() => setMenuOpen(false)}
            className="text-slate-400 hover:text-white transition"
          >
            <X />
          </button>
        </div>

        <div className="px-3 space-y-2">

          <DrawerItem
            icon={<Home size={20} />}
            title="Dashboard"
            active={currentPage === "dashboard"}
            onClick={() => {
              setCurrentPage("dashboard");
              setMenuOpen(false);
            }}
          />

          <DrawerItem
            icon={<Shield size={20} />}
            title="Safe Leave Planner"
            active={currentPage === "leavePlanner"}
            onClick={() => {
              setCurrentPage("leavePlanner");
              setMenuOpen(false);
            }}
          />

          <DrawerItem
            icon={<Target size={20} />}
            title="Goal Planner"
            active={currentPage === "goalPlanner"}
            onClick={() => {
              setCurrentPage("goalPlanner");
              setMenuOpen(false);
            }}
          />

          <DrawerItem
            icon={<BarChart3 size={20} />}
            title="Analytics"
            active={currentPage === "analytics"}
            onClick={() => {
              setCurrentPage("analytics");
              setMenuOpen(false);
            }}
          />

          <DrawerItem
            icon={<Settings size={20} />}
            title={isManageMode ? "Exit Manage Mode" : "Manage Subjects"}
            active={isManageMode}
            onClick={() => {
              setCurrentPage("dashboard");
              setIsManageMode(!isManageMode);
              setEditingSubjectId(null);
              setMenuOpen(false);
            }}
          />
        </div>


        {/* Logout */}
        <div className="absolute bottom-5 left-3 right-3">
          <button
            onClick={() => {
              setMenuOpen(false);
              handleLogout();
            }}
            className="w-full flex items-center gap-3 rounded-xl px-4 py-3 bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </div>
    </>
  );
}

function DrawerItem({ icon, title, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200 hover:translate-x-1
      ${
        active
          ? "bg-violet-600 text-white shadow-lg shadow-violet-600/20"
          : "text-slate-300 hover:bg-slate-800"
      }`}
    >
      {icon}
      <span className="font-medium">{title}</span>
    </button>
  );
}