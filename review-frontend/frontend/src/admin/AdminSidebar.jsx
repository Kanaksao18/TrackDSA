import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Layers,
  FileText,
  Users,
  Video
} from "lucide-react";

const navItems = [
  {
    label: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Subjects",
    path: "/admin/subjects",
    icon: BookOpen,
  },
  {
    label: "Topics",
    path: "/admin/topics",
    icon: Layers,
  },
  {
    label: "Content",
    path: "/admin/content",
    icon: FileText,
  },
  {
    label: "Users",
    path: "/admin/users",
    icon: Users,
  },
  {
    label: "Mock Interviews",
    path: "/admin/mock-interviews",
    icon: Video,
  }
];

export default function AdminSidebar() {
  return (
    <aside className="w-64 h-screen bg-[#050b14]/95 backdrop-blur-xl border-r border-white/5 flex flex-col relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-[50px] rounded-full pointer-events-none" />

      {/* Logo */}
      <div className="h-[73px] flex items-center px-6 border-b border-white/5 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.4)]">
            <span className="font-bold text-white text-lg leading-none">P</span>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent tracking-tight">
            Admin Panel
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-8 space-y-2 relative z-10 overflow-y-auto custom-scrollbar">
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 ml-2">Management</div>
        
        {navItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `
              flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 group
              ${
                isActive
                  ? "bg-gradient-to-r from-purple-500/20 to-indigo-500/10 text-purple-300 border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.1)]"
                  : "text-gray-400 hover:bg-white/[0.03] hover:text-gray-200 border border-transparent"
              }
              `
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={20} className={`transition-transform duration-300 ${isActive ? 'scale-110 text-purple-400' : 'group-hover:scale-110'}`} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-white/5">
        <div className="bg-gradient-to-r from-purple-500/10 to-indigo-500/10 p-4 rounded-xl border border-purple-500/20">
          <h4 className="text-sm font-bold text-purple-300">Admin Mode</h4>
          <p className="text-xs text-gray-400 mt-1">Full access granted</p>
        </div>
      </div>
    </aside>
  );
}
