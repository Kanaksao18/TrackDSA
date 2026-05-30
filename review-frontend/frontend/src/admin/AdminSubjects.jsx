import { useEffect, useState } from "react";
import adminApi from "../services/adminApi";
import AdminLayout from "./AdminLayout";
import { BookOpen, Plus, Trash2, Search, Settings } from "lucide-react";

export default function AdminSubjects() {
  const [subjects, setSubjects] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const loadSubjects = async () => {
    try {
      setLoading(true);
      const res = await adminApi.get("/subjects");
      setSubjects(res.data);
    } catch (err) {
      console.error("Failed to load subjects", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSubjects();
  }, []);

  const createSubject = async () => {
    if (!name.trim()) {
      alert("Subject name required");
      return;
    }

    try {
      await adminApi.post("/subjects", { name });
      setName("");
      loadSubjects();
    } catch (err) {
      alert("Failed to create subject");
    }
  };

  const deleteSubject = async (id) => {
    if (!window.confirm("Delete this subject?")) return;
    try {
      await adminApi.delete(`/subjects/${id}`);
      setSubjects((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      alert("Failed to delete subject");
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center gap-4 mb-8 animate-fade-in">
        <div className="p-3 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
          <BookOpen className="text-blue-400" size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Subjects</h1>
          <p className="text-gray-400 mt-1">Add or remove core subjects for learning paths</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Create */}
        <div className="lg:col-span-1">
          <div className="glass-panel p-6 rounded-3xl sticky top-8">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Plus size={18} className="text-emerald-400" /> Add New Subject
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Subject Name</label>
                <input
                  placeholder="e.g., Operating Systems"
                  className="w-full p-3 bg-black/40 border border-white/10 rounded-xl focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all text-white placeholder-gray-600 outline-none"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <button
                onClick={createSubject}
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-400 hover:to-indigo-400 text-white font-bold py-3 rounded-xl shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all flex items-center justify-center gap-2"
              >
                <Plus size={20} /> Create Subject
              </button>
            </div>
          </div>
        </div>

        {/* List */}
        <div className="lg:col-span-2">
          <div className="glass-panel rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-black/20">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Settings size={18} className="text-purple-400" /> Subject Library
              </h2>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="Search subjects..." 
                  className="bg-black/40 border border-white/5 rounded-lg py-1.5 pl-9 pr-4 text-sm text-white focus:outline-none focus:border-blue-500/50 w-48 transition-all"
                />
              </div>
            </div>

            {loading ? (
              <div className="p-8 flex flex-col items-center justify-center text-gray-400">
                <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mb-4" />
                Loading subjects...
              </div>
            ) : subjects.length === 0 ? (
              <div className="p-12 text-center flex flex-col items-center justify-center border-t border-white/5">
                <BookOpen className="text-gray-600 mb-4" size={48} />
                <h3 className="text-lg font-bold text-gray-300">No Subjects Found</h3>
                <p className="text-gray-500 text-sm mt-1">Create your first subject to get started</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-black/40 border-y border-white/5 text-gray-400">
                    <tr>
                      <th className="p-4 text-left font-semibold tracking-wider">Subject Name</th>
                      <th className="p-4 text-center font-semibold tracking-wider">Topics Count</th>
                      <th className="p-4 text-right font-semibold tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {subjects.map((s) => (
                      <tr key={s.id} className="hover:bg-white/[0.02] transition-colors group">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                              <BookOpen size={14} />
                            </div>
                            <span className="font-medium text-gray-200">{s.name}</span>
                          </div>
                        </td>
                        <td className="p-4 text-center text-gray-400 font-mono">
                          {s.topics ? s.topics.length : 0}
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => deleteSubject(s.id)}
                            className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors inline-flex"
                            title="Delete Subject"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
