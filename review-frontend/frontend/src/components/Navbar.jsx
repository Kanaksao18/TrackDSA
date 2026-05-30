import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { Search, Bell, User, LogOut, Shield, Menu, X } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const isAdmin = user?.role === "ADMIN";

  return (
    <nav className="bg-[#020617] border-b border-white/10">
      <div className="h-16 px-6 flex items-center gap-6">

        {/* Brand */}
        <Link
          to="/dashboard"
          className="text-lg font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          PrepPilot
        </Link>

        {isAdmin && (
          <span className="hidden md:block text-xs px-2 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/30">
            ADMIN
          </span>
        )}

        <div className="flex-1" />

        {/* Desktop Search */}
        <div className="hidden md:flex items-center gap-2 bg-[#0b1220] border border-white/10 rounded-xl px-4 py-2 w-64">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm text-white placeholder-gray-400 w-full"
          />
        </div>

        {/* Desktop Right Section */}
        <div className="hidden md:flex items-center gap-5">
          {user ? (
            <>
              {isAdmin && (
                <button
                  onClick={() => navigate("/admin")}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/10 transition"
                >
                  <Shield size={14} />
                  Admin
                </button>
              )}

              <button className="relative text-gray-400 hover:text-white">
                <Bell size={18} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full" />
              </button>

              <button
                onClick={() => navigate("/profile")}
                className="w-9 h-9 rounded-full flex items-center justify-center bg-gradient-to-br from-cyan-500 to-blue-600 ring-2 ring-cyan-400/40 hover:ring-cyan-400 transition"
              >
                <User size={16} className="text-white" />
              </button>

              <button
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                className="flex items-center gap-1 px-3 py-1.5 text-sm text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/10 hover:text-red-300 transition"
              >
                <LogOut size={14} />
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="px-3 py-1.5 text-sm text-gray-300 border border-white/20 rounded-lg hover:bg-white/10 transition"
              >
                Login
              </button>

              <button
                onClick={() => navigate("/signup")}
                className="px-3 py-1.5 text-sm text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg hover:opacity-90 transition"
              >
                Sign Up
              </button>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-300"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 space-y-4 border-t border-white/10">
          {user ? (
            <>
              {isAdmin && (
                <button
                  onClick={() => navigate("/admin")}
                  className="flex items-center gap-2 text-red-400"
                >
                  <Shield size={16} />
                  Admin Panel
                </button>
              )}

              <button
                onClick={() => navigate("/profile")}
                className="flex items-center gap-2 text-gray-300"
              >
                <User size={16} />
                Profile
              </button>

              <button
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                className="flex items-center gap-2 text-red-400"
              >
                <LogOut size={16} />
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="block w-full text-left text-gray-300"
              >
                Login
              </button>
              <button
                onClick={() => navigate("/signup")}
                className="block w-full text-left text-cyan-400"
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
