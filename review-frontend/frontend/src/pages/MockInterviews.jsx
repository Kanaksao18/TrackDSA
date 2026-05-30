import { useEffect, useState } from "react";
import SideBar from "../components/SideBar";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { Search, Plus, Filter, Award, Target, Trophy, Trash2, X, Star, Calendar, MessageSquare, Briefcase } from "lucide-react";

export default function MockInterviews() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const fetchInterviews = async () => {
    try {
      const res = await API.get("/api/interviews/my");
      setInterviews(res.data);
    } catch (err) {
      console.error("Failed to fetch interviews", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInterviews();
  }, []);

  /* 📊 Stats */
  const total = interviews.length;
  const avg = total > 0 ? interviews.reduce((a, b) => a + b.score, 0) / total : 0;
  const highScores = interviews.filter((i) => i.score >= 80).length;

  /* 🔍 Filtering */
  const filtered = interviews.filter(
    (i) =>
      i.company.toLowerCase().includes(search.toLowerCase()) &&
      (typeFilter === "All" || i.type === typeFilter)
  );

  return (
    <div className="flex h-screen bg-[#050b14] text-white overflow-hidden selection:bg-blue-500/30">
      <div className="sticky top-0 h-screen flex-shrink-0 z-20">
        <SideBar />
      </div>

      <div className="flex-1 flex flex-col relative">
        <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] bg-amber-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[10%] right-[-10%] w-[30%] h-[30%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex-shrink-0 z-10 border-b border-white/5 bg-[#050b14]/80 backdrop-blur-md">
          <Navbar />
        </div>

        <main className="flex-1 overflow-y-auto px-6 py-8 space-y-8 relative z-10 custom-scrollbar">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 animate-fade-in">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-amber-500/10 rounded-xl border border-amber-500/20">
                  <Award className="text-amber-400" size={24} />
                </div>
                <h1 className="text-3xl font-bold tracking-tight">Mock Interviews</h1>
              </div>
              <p className="text-gray-400">
                Track your interview practice, scores, and actionable feedback
              </p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="px-5 py-2.5 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 rounded-xl font-medium shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all hover:scale-105 flex items-center justify-center gap-2 text-sm text-white"
            >
              <Plus size={18} />
              Add Interview
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard 
              value={total} 
              label="Total Interviews" 
              icon={<Target size={24} className="text-blue-400" />} 
              color="blue" 
            />
            <StatCard 
              value={`${avg.toFixed(0)}%`} 
              label="Average Score" 
              icon={<Award size={24} className="text-emerald-400" />} 
              color="emerald" 
            />
            <StatCard 
              value={highScores} 
              label="High Scores (80%+)" 
              icon={<Trophy size={24} className="text-amber-400" />} 
              color="amber" 
            />
          </div>

          {/* Filters & Search */}
          <div className="glass-panel p-4 rounded-2xl flex flex-col sm:flex-row flex-wrap gap-4 items-center justify-between">
            <div className="relative w-full sm:w-auto flex-1 min-w-[250px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                placeholder="Search by company..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all text-sm outline-none"
              />
            </div>

            <div className="relative w-full sm:w-48">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#0a1120] border border-white/10 focus:border-amber-500/50 appearance-none transition-all text-sm outline-none cursor-pointer"
              >
                <option value="All">All Types</option>
                <option value="Technical">Technical</option>
                <option value="HR">HR</option>
                <option value="Managerial">Managerial</option>
              </select>
            </div>
          </div>

          {/* List/Table */}
          <div className="space-y-4">
            {loading ? (
              <div className="glass-panel p-12 rounded-2xl text-center text-gray-400 flex flex-col items-center justify-center gap-4">
                <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
                Loading your interview history...
              </div>
            ) : filtered.length === 0 ? (
              <div className="glass-panel p-16 rounded-3xl text-center flex flex-col items-center justify-center border-dashed">
                <div className="p-4 bg-white/5 rounded-full mb-4">
                  <Briefcase size={32} className="text-gray-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-300">No interviews found</h3>
                <p className="text-gray-500 mt-2 max-w-sm mx-auto">
                  Record your mock interviews here to track your progress and review feedback over time.
                </p>
                <button 
                  onClick={() => setShowModal(true)}
                  className="mt-6 px-6 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-medium transition-colors"
                >
                  Add your first interview
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {filtered.map((i) => (
                  <InterviewCard key={i.id} interview={i} onDelete={() => {
                    if (confirm("Delete this interview record?")) {
                      API.delete(`/api/interviews/${i.id}`).then(fetchInterviews);
                    }
                  }} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      {showModal && (
        <AddInterviewModal
          onClose={() => setShowModal(false)}
          onSuccess={fetchInterviews}
        />
      )}
    </div>
  );
}

/* ---------------- Components ---------------- */

function StatCard({ value, label, icon, color }) {
  const colorStyles = {
    blue: "from-blue-500/20 to-blue-600/5 border-blue-500/20",
    emerald: "from-emerald-500/20 to-emerald-600/5 border-emerald-500/20",
    amber: "from-amber-500/20 to-amber-600/5 border-amber-500/20",
  };

  return (
    <div className={`glass-panel rounded-3xl bg-gradient-to-br ${colorStyles[color]} p-6 flex items-center justify-between hover-lift`}>
      <div>
        <div className="text-gray-400 text-sm font-medium mb-1">{label}</div>
        <div className="text-4xl font-bold">{value}</div>
      </div>
      <div className="p-4 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5">
        {icon}
      </div>
    </div>
  );
}

function InterviewCard({ interview, onDelete }) {
  const date = new Date(interview.date).toLocaleDateString(undefined, { 
    month: 'short', day: 'numeric', year: 'numeric' 
  });
  
  const getScoreColor = (score) => {
    if (score >= 80) return "text-emerald-400 bg-emerald-500/10 border-emerald-500/20";
    if (score >= 60) return "text-amber-400 bg-amber-500/10 border-amber-500/20";
    return "text-rose-400 bg-rose-500/10 border-rose-500/20";
  };

  const scoreClass = getScoreColor(interview.score);

  return (
    <div className="glass-panel p-6 rounded-3xl relative group hover-lift transition-all duration-300">
      <button
        onClick={onDelete}
        className="absolute top-6 right-6 p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-colors opacity-0 group-hover:opacity-100"
        title="Delete Record"
      >
        <Trash2 size={18} />
      </button>

      <div className="flex items-start justify-between mb-4 pr-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 flex items-center justify-center text-lg font-bold shadow-inner">
            {interview.company.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="text-lg font-bold tracking-tight text-white">{interview.company}</h3>
            <div className="flex items-center gap-3 mt-1">
              <span className="flex items-center gap-1 text-xs font-medium text-gray-400 bg-black/40 px-2 py-0.5 rounded-md border border-white/5">
                <Briefcase size={12} /> {interview.type}
              </span>
              <span className="flex items-center gap-1 text-xs font-medium text-gray-500">
                <Calendar size={12} /> {date}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <div className={`shrink-0 flex flex-col items-center justify-center p-3 rounded-2xl border ${scoreClass} min-w-[80px]`}>
          <Star size={16} className="mb-1 opacity-80" />
          <span className="text-2xl font-bold font-mono tracking-tighter">{interview.score}</span>
          <span className="text-[10px] uppercase tracking-wider font-semibold opacity-70">Score</span>
        </div>
        
        <div className="flex-1 bg-black/20 p-4 rounded-2xl border border-white/5 relative overflow-hidden">
          <MessageSquare className="absolute top-4 right-4 text-white/5" size={40} />
          <p className="text-sm text-gray-300 relative z-10 leading-relaxed italic">
            "{interview.feedback || "No feedback provided."}"
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Modal ---------------- */

function AddInterviewModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    company: "",
    type: "Technical",
    score: "",
    date: new Date().toISOString().split("T")[0],
    feedback: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.company.trim()) return alert("Company name is required");
    if (form.score === "" || form.score < 0 || form.score > 100) return alert("Please enter a valid score (0-100)");
    
    try {
      await API.post("/api/interviews", form);
      onSuccess();
      onClose();
    } catch {
      alert("Failed to add interview");
    }
  };

  return (
    <div className="fixed inset-0 bg-[#050b14]/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-[#0b1220] w-full max-w-md rounded-3xl p-8 border border-white/10 shadow-2xl animate-float" style={{ animation: 'none', transform: 'translateY(0)' }}>
        
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Award className="text-amber-400" /> Record Interview
          </h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <div className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-300 ml-1">Company</label>
            <input
              name="company"
              placeholder="e.g. Google, Microsoft"
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all placeholder:text-gray-600"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-300 ml-1">Type</label>
              <select
                name="type"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#0f172a] border border-white/10 focus:border-amber-500/50 outline-none appearance-none cursor-pointer"
                value={form.type}
              >
                <option>Technical</option>
                <option>HR</option>
                <option>Managerial</option>
              </select>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-300 ml-1">Score (0-100)</label>
              <input
                name="score"
                type="number"
                min="0"
                max="100"
                placeholder="e.g. 85"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#0f172a] border border-white/10 focus:border-amber-500/50 outline-none transition-all placeholder:text-gray-600"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-300 ml-1">Date</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-[#0f172a] border border-white/10 focus:border-amber-500/50 outline-none cursor-text [color-scheme:dark]"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-300 ml-1">Feedback & Notes</label>
            <textarea
              name="feedback"
              placeholder="What went well? What needs improvement?"
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 outline-none transition-all placeholder:text-gray-600 resize-none"
              rows={3}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-8">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-transparent hover:bg-white/5 border border-transparent hover:border-white/10 rounded-xl transition-all font-medium text-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-medium shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all hover:scale-105"
          >
            Save Record
          </button>
        </div>
      </div>
    </div>
  );
}
