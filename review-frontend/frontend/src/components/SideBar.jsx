import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FiGrid,
  FiCode,
  FiBookOpen,
  FiBarChart2,
  FiUsers,
  FiFileText,
  FiLogOut,
  FiMenu,
  FiX,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import { useAuthStore } from "../store/authStore";

const menu = [
  { name: "Dashboard", path: "/dashboard", icon: FiGrid },
  { name: "DSA Tracker", path: "/dsa", icon: FiCode },
  { name: "Subjects", path: "/subjects", icon: FiBookOpen },
  { name: "Analytics", path: "/analytics", icon: FiBarChart2 },
  { name: "Mock Interviews", path: "/mocks", icon: FiUsers },
  { name: "Resume Mode", path: "/resume", icon: FiFileText },
];

export default function Sidebar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Hamburger */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-[#0a1025] border border-white/10 rounded-lg text-white"
      >
        <FiMenu size={20} />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static z-50
          ${isCollapsed ? "w-20" : "w-64"}
          min-h-screen
          flex flex-col
          bg-gradient-to-b from-[#050b17] to-[#0a1025]
          border-r border-white/10
          transform transition-all duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        {/* Mobile Close */}
        <div className="md:hidden flex justify-end p-4">
          <button onClick={() => setIsOpen(false)}>
            <FiX size={20} className="text-white" />
          </button>
        </div>

        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-6 border-b border-white/10">
          {!isCollapsed && (
            <div>
              <h1 className="text-white font-semibold text-lg">PrepPilot</h1>
              <p className="text-xs text-gray-400">Placement Tracker</p>
            </div>
          )}

          {/* Collapse Toggle */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-gray-400 hover:text-white transition"
          >
            {isCollapsed ? <FiChevronRight /> : <FiChevronLeft />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2 py-6 space-y-2">
          {menu.map(({ name, path, icon: Icon }, i) => (
            <NavLink
              key={name}
              to={path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-4 py-3 rounded-xl
                transition-all duration-200 ease-in-out
                hover:scale-[1.02]
                ${
                  isActive
                    ? "bg-gradient-to-r from-blue-500/20 to-purple-600/20 text-blue-400 border border-blue-500/30"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`
              }
              style={{
                animation: `fadeIn 0.3s ease forwards`,
                animationDelay: `${i * 0.05}s`,
              }}
            >
              <Icon size={18} />

              {!isCollapsed && (
                <span className="text-sm font-medium transition-opacity duration-200">
                  {name}
                </span>
              )}

              {/* Tooltip */}
              {isCollapsed && (
                <span className="absolute left-20 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition">
                  {name}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User Section */}
        {!isCollapsed && (
          <div className="px-6 py-4 border-t border-white/10">
            {user ? (
              <>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                    {user?.name?.[0] || "U"}
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium">
                      {user?.name || "User"}
                    </p>
                    <p className="text-xs text-gray-400">{user?.email}</p>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-sm text-red-400 hover:text-red-500 transition"
                >
                  <FiLogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2">
                <NavLink
                  to="/login"
                  className="text-sm text-center bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/signup"
                  className="text-sm text-center border border-white/20 hover:bg-white/10 text-gray-300 py-2 rounded-lg transition"
                >
                  Sign Up
                </NavLink>
              </div>
            )}
          </div>
        )}
      </aside>

      {/* Animation Keyframes */}
      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateX(-5px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
        `}
      </style>
    </>
  );
}
