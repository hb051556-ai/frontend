import { BookOpen, ClipboardList, LayoutDashboard, LogOut, Moon, Shield, Sun, Upload } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../state/AuthContext";

const navBase = "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition";

export default function Layout({ darkMode, setDarkMode }) {
  const { user, logout } = useAuth();
  const links = [
    { to: "/", label: "Dashboard", icon: LayoutDashboard },
    { to: "/upload", label: "Upload", icon: Upload },
    { to: "/browse", label: "Browse", icon: BookOpen },
    { to: "/profile", label: "Profile", icon: ClipboardList },
    ...(user?.role === "admin" ? [{ to: "/admin", label: "Admin", icon: Shield }] : []),
  ];

  return (
    <div className="min-h-screen md:flex">
      <aside className="w-full border-b bg-white p-4 dark:bg-slate-900 md:min-h-screen md:w-64 md:border-b-0 md:border-r">
        <div className="mb-6">
          <h1 className="text-lg font-semibold text-slate-900 dark:text-white">NotesHub</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Student Notes Sharing</p>
        </div>
        <nav className="space-y-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `${navBase} ${isActive ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white" : "hover:bg-slate-100 dark:hover:bg-slate-800"}`
              }
            >
              <link.icon size={16} />
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-6 space-y-2">
          <button className={`${navBase} w-full hover:bg-slate-100 dark:hover:bg-slate-800`} onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
          <button className={`${navBase} w-full hover:bg-slate-100 dark:hover:bg-slate-800`} onClick={logout}>
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>
      <main className="flex-1 p-4 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}
