import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

const AppLayout = () => {
  const { user, logout } = useAuth();
  const navItemClass = ({ isActive }) =>
    `rounded-xl px-3 py-2 text-sm font-medium transition ${
      isActive ? "border border-indigo-400/40 bg-indigo-500/25 text-indigo-200" : "text-slate-300 hover:bg-slate-800/70"
    }`;

  const navItems = [
    { path: "/dashboard", label: "Dashboard" },
    { path: "/jobs/apply", label: "Apply Job" },
    { path: "/applications", label: "Application List" },
    { path: "/profile", label: "Profile" },
    ...(user?.role === "admin"
      ? [
          { path: "/admin/users", label: "Admin Users" },
          { path: "/admin/applications", label: "Admin Applications" },
        ]
      : []),
  ];

  return (
    <div className="h-dvh overflow-hidden text-slate-100">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-3 md:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link to="/dashboard" className="text-xl font-bold tracking-tight">
              Job Hunter
            </Link>
            <span className="hidden text-xs text-slate-400 md:inline">{user?.role === "admin" ? "Admin workspace" : "Applicant workspace"}</span>
          </div>
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={navItemClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <p className="hidden max-w-44 truncate text-xs text-slate-400 md:block">{user?.email}</p>
            <button onClick={logout} className="rounded-xl bg-rose-600 px-3 py-2 text-xs font-semibold hover:bg-rose-500 md:text-sm">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="h-dvh overflow-y-auto px-3 pb-24 pt-20 md:px-6 md:pt-22">
        <div className="mx-auto max-w-7xl rounded-2xl border border-slate-800/80 bg-slate-950/60 p-4 md:p-7">
          <div className="mb-4 flex flex-wrap gap-2 lg:hidden">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} className={navItemClass}>
                {item.label}
              </NavLink>
            ))}
          </div>
          <Outlet />
        </div>
      </main>

      <footer className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-800/70 bg-slate-950/85 backdrop-blur">
        <div className="mx-auto flex min-h-14 max-w-7xl flex-col items-center justify-between gap-1 px-3 py-2 text-center md:flex-row md:px-6 md:text-left">
          <p className="text-xs text-slate-400">Job Hunter - Track applications, automate outreach, and manage follow-ups.</p>
          <p className="text-xs text-slate-400">Developed by PRABANJAN with Cursor AI</p>
        </div>
      </footer>
    </div>
  );
};

export default AppLayout;
