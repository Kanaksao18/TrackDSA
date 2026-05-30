import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout";
import {
  createInterview,
  updateInterview,
  deleteInterview,
} from "../services/interviewApi";
import API from "../services/api";
import { Video, Plus, Search, Building2, Calendar, Star, MessageSquare, Trash2, Edit3, X } from "lucide-react";

export default function AdminMockInterviews() {
  const [interviews, setInterviews] = useState([]);
  const [form, setForm] = useState({
    userId: "",
    company: "",
    type: "Technical",
    score: "",
    date: "",
    feedback: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);

  /* ---------------- Load Interviews ---------------- */

  useEffect(() => {
    fetchAllInterviews();
  }, []);

  const fetchAllInterviews = async () => {
    try {
      const res = await API.get("/api/admin/interviews");
      setInterviews(res.data || []);
    } catch (error) {
      console.error("Failed to load interviews", error);
    }
  };

  /* ---------------- Actions ---------------- */

  const handleSubmit = async () => {
    if (!form.userId || !form.company || !form.date) {
      alert("User ID, company and date are required");
      return;
    }

    setLoading(true);
    try {
      if (editingId) {
        await updateInterview(editingId, form);
      } else {
        await createInterview(form);
      }
      resetForm();
      fetchAllInterviews();
      setIsFormOpen(false);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    setForm({
      userId: item.userId,
      company: item.company,
      type: item.type,
      score: item.score,
      date: item.date,
      feedback: item.feedback,
    });
    setEditingId(item.id);
    setIsFormOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this interview record?")) return;
    await deleteInterview(id);
    fetchAllInterviews();
  };

  const resetForm = () => {
    setForm({
      userId: "",
      company: "",
      type: "Technical",
      score: "",
      date: "",
      feedback: "",
    });
    setEditingId(null);
  };

  const closeForm = () => {
    resetForm();
    setIsFormOpen(false);
  };

  /* ---------------- UI ---------------- */

  return (
    <AdminLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-in">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-2xl border border-orange-500/20 shadow-[0_0_15px_rgba(249,115,22,0.15)]">
            <Video className="text-orange-400" size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Mock Interviews</h1>
            <p className="text-gray-400 mt-1">Manage user interview feedback and scores</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search interviews..." 
              className="bg-black/40 border border-white/5 rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-orange-500/50 w-48 transition-all"
            />
          </div>
          <button 
            onClick={() => { resetForm(); setIsFormOpen(true); }}
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white font-bold py-2 px-4 rounded-xl shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all flex items-center justify-center gap-2"
          >
            <Plus size={18} /> Add Record
          </button>
        </div>
      </div>

      {/* Add / Edit Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="glass-panel w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative">
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-black/40">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                {editingId ? <Edit3 size={20} className="text-orange-400" /> : <Plus size={20} className="text-emerald-400" />}
                {editingId ? "Edit Interview Record" : "Add Interview Record"}
              </h2>
              <button onClick={closeForm} className="text-gray-400 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">User ID</label>
                  <input
                    placeholder="Enter user ID..."
                    value={form.userId}
                    onChange={(e) => setForm({ ...form, userId: e.target.value })}
                    className="w-full p-3 bg-black/40 border border-white/10 rounded-xl focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all text-white placeholder-gray-600 outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Company</label>
                  <div className="relative">
                    <Building2 size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      placeholder="Company name..."
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      className="w-full p-3 pl-10 bg-black/40 border border-white/10 rounded-xl focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all text-white placeholder-gray-600 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Interview Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="w-full p-3 bg-black/40 border border-white/10 rounded-xl focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all text-white appearance-none outline-none"
                  >
                    <option value="Technical" className="bg-[#0b1220]">Technical</option>
                    <option value="HR" className="bg-[#0b1220]">HR</option>
                    <option value="Managerial" className="bg-[#0b1220]">Managerial</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Score /100</label>
                  <div className="relative">
                    <Star size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      type="number"
                      placeholder="e.g. 85"
                      value={form.score}
                      onChange={(e) => setForm({ ...form, score: Number(e.target.value) })}
                      className="w-full p-3 pl-10 bg-black/40 border border-white/10 rounded-xl focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all text-white placeholder-gray-600 outline-none"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Interview Date</label>
                  <div className="relative">
                    <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                    <input
                      type="date"
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                      className="w-full p-3 pl-10 bg-black/40 border border-white/10 rounded-xl focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all text-white outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Detailed Feedback</label>
                <div className="relative">
                  <MessageSquare size={16} className="absolute left-3 top-3 text-gray-500" />
                  <textarea
                    placeholder="Provide constructive feedback for the user..."
                    value={form.feedback}
                    onChange={(e) => setForm({ ...form, feedback: e.target.value })}
                    className="w-full p-3 pl-10 bg-black/40 border border-white/10 rounded-xl focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/50 transition-all text-white placeholder-gray-600 outline-none min-h-[120px]"
                  />
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-white/5 bg-black/40 flex justify-end gap-3">
              <button
                onClick={closeForm}
                className="px-5 py-2.5 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-colors font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-400 hover:to-red-400 text-white font-bold py-2.5 px-6 rounded-xl shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
                {editingId ? "Save Changes" : "Create Record"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interview List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
        {interviews.length === 0 ? (
          <div className="col-span-full glass-panel rounded-3xl p-12 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
              <Video className="text-gray-500" size={40} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No Interviews Recorded</h3>
            <p className="text-gray-400 max-w-md">You haven't added any mock interview feedback yet. Click the Add Record button to create one.</p>
          </div>
        ) : (
          interviews.map((item) => (
            <div
              key={item.id}
              className="glass-panel p-6 rounded-3xl hover-lift group relative overflow-hidden flex flex-col h-full"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="p-2 bg-black/40 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-colors backdrop-blur-md"
                  title="Edit"
                >
                  <Edit3 size={16} />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 bg-red-500/20 hover:bg-red-500/40 rounded-lg text-red-400 hover:text-red-300 transition-colors backdrop-blur-md"
                  title="Delete"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <div className="flex items-start justify-between mb-4 mt-2">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-gray-300 mb-3">
                    <Building2 size={12} className="text-orange-400" />
                    {item.company}
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {item.type} Interview
                  </h3>
                </div>
                
                <div className="flex flex-col items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/30 flex-shrink-0">
                  <span className="text-lg font-bold text-orange-400 leading-none">{item.score}</span>
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold mt-1">/100</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-400 mb-6 border-b border-white/5 pb-4">
                <div className="flex items-center gap-1.5">
                  <Calendar size={14} className="text-gray-500" />
                  {item.date}
                </div>
                <div className="w-1 h-1 rounded-full bg-gray-600"></div>
                <div className="font-mono text-xs">User: {item.userId}</div>
              </div>

              <div className="flex-1 bg-black/20 rounded-xl p-4 border border-white/5 relative">
                <MessageSquare size={16} className="absolute top-4 left-4 text-gray-500" />
                <p className="text-sm text-gray-300 leading-relaxed pl-8">
                  {item.feedback || "No feedback provided."}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </AdminLayout>
  );
}
