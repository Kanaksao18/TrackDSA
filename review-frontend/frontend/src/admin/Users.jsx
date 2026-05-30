import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import API from "../services/api";
import { useToast } from "../context/ToastContext";
import { Users as UsersIcon, Shield, Trash2, Search, ArrowUpCircle, User as UserIcon } from "lucide-react";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [size] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const { showToast } = useToast();

  /* ---------------- Fetch Users ---------------- */

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const { data } = await API.get("/users/all", {
          params: { page, size, sortBy: "id", direction: "asc" },
        });
        setUsers(data.content || []);
        setTotalPages(data.totalPages || 0);
        setTotalElements(data.totalElements || 0);
      } catch (err) {
        showToast(
          err.response?.data?.message || "Failed to load users",
          "error"
        );
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [page, size, showToast]);

  /* ---------------- Actions ---------------- */

  const promoteUser = async (id) => {
    if (!window.confirm("Promote this user to Admin?")) return;
    try {
      const { data } = await API.patch(`/users/${id}/role`, {
        role: "ADMIN",
      });
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? data : u))
      );
      showToast("User promoted to Admin", "success");
    } catch (err) {
      showToast(
        err.response?.data?.message || "Failed to promote user",
        "error"
      );
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user? This cannot be undone.")) return;
    try {
      await API.delete(`/users/${id}`);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      showToast("User deleted successfully", "success");
    } catch (err) {
      showToast(
        err.response?.data?.message || "Failed to delete user",
        "error"
      );
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-8 animate-fade-in">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-2xl border border-pink-500/20 shadow-[0_0_15px_rgba(236,72,153,0.15)]">
            <UsersIcon className="text-pink-400" size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Manage Users</h1>
            <p className="text-gray-400 mt-1">View and manage platform accounts ({totalElements} total)</p>
          </div>
        </div>
        
        <div className="hidden sm:flex relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search users..." 
            className="bg-black/40 border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-pink-500/50 w-64 transition-all"
          />
        </div>
      </div>

      <div className="glass-panel rounded-3xl overflow-hidden flex flex-col h-[calc(100vh-200px)] min-h-[500px]">
        <div className="flex-1 overflow-x-auto overflow-y-auto custom-scrollbar">
          {loading && users.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <div className="w-8 h-8 border-2 border-pink-500 border-t-transparent rounded-full animate-spin mb-4" />
              Loading users...
            </div>
          ) : users.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                <UsersIcon className="text-gray-600" size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-300">No Users Found</h3>
              <p className="text-sm text-gray-500 mt-2">There are no user accounts yet.</p>
            </div>
          ) : (
            <table className="min-w-full text-sm">
              <thead className="bg-black/60 text-gray-400 sticky top-0 z-10 backdrop-blur-md">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold tracking-wider border-b border-white/5">User Profile</th>
                  <th className="px-6 py-4 text-left font-semibold tracking-wider border-b border-white/5">Role</th>
                  <th className="px-6 py-4 text-right font-semibold tracking-wider border-b border-white/5">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5">
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-white/[0.02] transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg border-2 ${
                          user.role === 'ADMIN' 
                          ? 'bg-purple-500/10 border-purple-500/30 text-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.2)]' 
                          : 'bg-blue-500/10 border-blue-500/30 text-blue-400'
                        }`}>
                          {user.name ? user.name.charAt(0).toUpperCase() : <UserIcon size={18} />}
                        </div>
                        <div>
                          <div className="font-bold text-gray-200">{user.name || 'Unknown User'}</div>
                          <div className="text-gray-500 text-xs mt-0.5">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${
                          user.role === "ADMIN"
                            ? "bg-purple-500/10 text-purple-400 border-purple-500/30"
                            : "bg-blue-500/10 text-blue-400 border-blue-500/30"
                        }`}
                      >
                        {user.role === 'ADMIN' ? <Shield size={12} /> : <UserIcon size={12} />}
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        {user.role !== "ADMIN" && (
                          <button
                            onClick={() => promoteUser(user.id)}
                            className="p-2 text-gray-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors flex items-center gap-1.5"
                            title="Promote to Admin"
                          >
                            <ArrowUpCircle size={16} /> <span className="text-xs font-semibold hidden sm:inline">Promote</span>
                          </button>
                        )}
                        <button
                          onClick={() => deleteUser(user.id)}
                          className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors flex items-center gap-1.5"
                          title="Delete User"
                        >
                          <Trash2 size={16} /> <span className="text-xs font-semibold hidden sm:inline">Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 0 && (
          <div className="flex justify-between items-center p-4 sm:p-6 border-t border-white/5 bg-black/40">
            <button
              disabled={page === 0}
              onClick={() => setPage((p) => p - 1)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 text-sm font-semibold transition-colors"
            >
              Previous
            </button>

            <span className="text-sm font-medium text-gray-400">
              Page <span className="text-white">{page + 1}</span> of <span className="text-white">{totalPages}</span>
            </span>

            <button
              disabled={page + 1 >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 text-sm font-semibold transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
