import { useEffect, useState } from "react";
import SideBar from "../components/SideBar";
import Navbar from "../components/Navbar";
import API from "../services/api";
import AnalyticsPanel from "../components/AnalyticsPanel";
import { Search, Plus, Filter, Code2, CheckCircle2, CircleDashed, Clock, Trash2, X, Sparkles } from "lucide-react";

export default function DSATracker() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // 🔍 Filters
  const [search, setSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState("All");
  const [levelFilter, setLevelFilter] = useState("All");

  const fetchProblems = async () => {
    try {
      const res = await API.get("/api/dsa");
      setProblems(res.data);
    } catch (err) {
      console.error("Failed to fetch problems", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProblems();
  }, []);

  // 📊 Stats
  const solved = problems.filter((p) => p.status === "Solved").length;
  const revision = problems.filter((p) => p.status === "Revision").length;
  const pending = problems.filter((p) => p.status === "Pending").length;

  // 🔍 Filtered problems
  const filteredProblems = problems.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (topicFilter === "All" || p.topic === topicFilter) &&
      (levelFilter === "All" || p.difficulty === levelFilter),
  );

  return (
    <div className="flex h-screen bg-[#050b14] text-white overflow-hidden selection:bg-blue-500/30">
      {/* Sidebar */}
      <div className="sticky top-0 h-screen flex-shrink-0 z-20">
        <SideBar />
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col relative">
        {/* Glow Effects */}
        <div className="absolute top-[-10%] right-[10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex-shrink-0 z-10 border-b border-white/5 bg-[#050b14]/80 backdrop-blur-md">
          <Navbar />
        </div>

        <main className="flex-1 overflow-y-auto px-6 py-8 space-y-8 relative z-10 custom-scrollbar">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 animate-fade-in">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-blue-500/10 rounded-xl border border-blue-500/20">
                  <Code2 className="text-blue-400" size={24} />
                </div>
                <h1 className="text-3xl font-bold tracking-tight">DSA Tracker</h1>
              </div>
              <p className="text-gray-400">
                Master problem-solving and track your progress across different topics.
              </p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl font-medium shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all hover:scale-105 flex items-center justify-center gap-2 text-sm"
            >
              <Plus size={18} />
              Add Problem
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard 
              title="Solved Problems" 
              value={solved} 
              icon={<CheckCircle2 size={24} className="text-emerald-400" />} 
              color="emerald" 
            />
            <StatCard 
              title="Needs Revision" 
              value={revision} 
              icon={<Clock size={24} className="text-amber-400" />} 
              color="amber" 
            />
            <StatCard 
              title="Pending" 
              value={pending} 
              icon={<CircleDashed size={24} className="text-gray-400" />} 
              color="gray" 
            />
          </div>

          {/* Filters & Search */}
          <div className="glass-panel p-4 rounded-2xl flex flex-col sm:flex-row flex-wrap gap-4 items-center justify-between">
            <div className="relative w-full sm:w-auto flex-1 min-w-[250px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                placeholder="Search problems by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all text-sm outline-none"
              />
            </div>

            <div className="flex gap-4 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-40">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                <select
                  value={topicFilter}
                  onChange={(e) => setTopicFilter(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#0a1120] border border-white/10 focus:border-blue-500/50 appearance-none transition-all text-sm outline-none cursor-pointer"
                >
                  <option>All Topics</option>
                  <option>Array</option>
                  <option>String</option>
                  <option>LinkedList</option>
                  <option>Stack</option>
                  <option>Queue</option>
                  <option>Tree</option>
                  <option>Graph</option>
                  <option>Dynamic Programming</option>
                  <option>Greedy</option>
                  <option>Binary Search Tree</option>
                  <option>Recursion</option>
                  <option>Backtracking</option>
                </select>
              </div>

              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="flex-1 sm:w-32 px-4 py-2.5 rounded-xl bg-[#0a1120] border border-white/10 focus:border-blue-500/50 appearance-none transition-all text-sm outline-none cursor-pointer"
              >
                <option>All Levels</option>
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-sm text-left">
                <thead className="bg-white/5 text-gray-400 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="p-5 font-medium">Problem Name</th>
                    <th className="p-5 font-medium">Topic</th>
                    <th className="p-5 font-medium">Difficulty</th>
                    <th className="p-5 font-medium">Status</th>
                    <th className="p-5 font-medium">Date Tracked</th>
                    <th className="p-5 font-medium text-center">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/5">
                  {loading ? (
                    <tr>
                      <td colSpan="6" className="p-8 text-center text-gray-400">
                        <div className="flex items-center justify-center gap-3">
                          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                          Loading problems...
                        </div>
                      </td>
                    </tr>
                  ) : filteredProblems.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="p-12 text-center text-gray-400">
                        <div className="flex flex-col items-center justify-center">
                          <Sparkles className="text-gray-600 mb-3" size={32} />
                          <p className="text-lg">No problems found</p>
                          <p className="text-sm text-gray-500 mt-1">Try adjusting your filters or search term</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredProblems.map((p) => (
                      <tr
                        key={p.id}
                        className="hover:bg-white/[0.02] transition-colors group"
                      >
                        <td className="p-5 font-medium text-gray-200">
                          <div className="flex items-center gap-2">
                            {p.status === "Solved" && <CheckCircle2 size={16} className="text-emerald-500" />}
                            {p.status === "Revision" && <Clock size={16} className="text-amber-500" />}
                            {p.status === "Pending" && <CircleDashed size={16} className="text-gray-500" />}
                            {p.name}
                          </div>
                        </td>

                        <td className="p-5">
                          <span className="px-3 py-1 text-[11px] uppercase tracking-wider font-medium rounded-full bg-white/5 border border-white/10 text-gray-300">
                            {p.topic}
                          </span>
                        </td>

                        <td className="p-5">
                          <Difficulty level={p.difficulty} />
                        </td>

                        <td className="p-5">
                          <select
                            value={p.status}
                            onChange={async (e) => {
                              const newStatus = e.target.value;
                              setProblems((prev) =>
                                prev.map((prob) =>
                                  prob.id === p.id ? { ...prob, status: newStatus } : prob,
                                ),
                              );
                              try {
                                await API.patch(`/api/dsa/${p.id}/status`, null, {
                                  params: { status: newStatus },
                                });
                              } catch (err) {
                                console.error("Status update failed", err);
                                fetchProblems();
                              }
                            }}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium border appearance-none cursor-pointer outline-none transition-colors
                              ${p.status === 'Solved' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20' : 
                                p.status === 'Revision' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400 hover:bg-amber-500/20' : 
                                'bg-gray-500/10 border-gray-500/20 text-gray-400 hover:bg-gray-500/20'}`}
                          >
                            <option value="Pending" className="bg-[#0a1120] text-white">Pending</option>
                            <option value="Solved" className="bg-[#0a1120] text-white">Solved</option>
                            <option value="Revision" className="bg-[#0a1120] text-white">Revision</option>
                          </select>
                        </td>

                        <td className="p-5 text-gray-400 text-sm">
                          {new Date(p.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                        </td>

                        <td className="p-5 text-center">
                          <button
                            onClick={() => {
                              if (confirm("Delete this problem?")) {
                                API.delete(`/api/dsa/${p.id}`).then(fetchProblems);
                              }
                            }}
                            className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                            title="Delete Problem"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="mt-8">
            <AnalyticsPanel />
          </div>
        </main>
      </div>

      {/* Add Modal */}
      {showModal && (
        <AddProblemModal
          onClose={() => setShowModal(false)}
          onSuccess={fetchProblems}
        />
      )}
    </div>
  );
}

/* ---------------- Helpers ---------------- */

function StatCard({ title, value, icon, color }) {
  const colorStyles = {
    emerald: "from-emerald-500/20 to-emerald-600/5 border-emerald-500/20",
    amber: "from-amber-500/20 to-amber-600/5 border-amber-500/20",
    gray: "from-gray-500/20 to-gray-600/5 border-gray-500/20",
  };

  return (
    <div className={`glass-panel rounded-3xl bg-gradient-to-br ${colorStyles[color]} p-6 flex items-center justify-between hover-lift`}>
      <div>
        <div className="text-gray-400 text-sm font-medium mb-1">{title}</div>
        <div className="text-4xl font-bold">{value}</div>
      </div>
      <div className="p-4 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5">
        {icon}
      </div>
    </div>
  );
}

function Difficulty({ level }) {
  const styles = {
    Easy: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Medium: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    Hard: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  };

  return (
    <span className={`px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wide border uppercase ${styles[level]}`}>
      {level}
    </span>
  );
}

/* ---------------- Modal ---------------- */

function AddProblemModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    topic: "Array",
    difficulty: "Easy",
    status: "Pending",
    date: new Date().toISOString().split("T")[0],
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.name.trim()) return alert("Problem name is required");
    try {
      await API.post("/api/dsa", form);
      onSuccess();
      onClose();
    } catch {
      alert("Failed to add problem");
    }
  };

  return (
    <div className="fixed inset-0 bg-[#050b14]/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-[#0b1220] w-full max-w-md rounded-3xl p-8 border border-white/10 shadow-2xl animate-float" style={{ animation: 'none', transform: 'translateY(0)' }}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Plus className="text-blue-400" /> Add Problem
          </h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-300 ml-1">Problem Name</label>
            <input
              name="name"
              placeholder="e.g. Two Sum"
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all placeholder:text-gray-600"
              autoFocus
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-300 ml-1">Topic</label>
              <select
                name="topic"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#0f172a] border border-white/10 focus:border-blue-500/50 outline-none appearance-none cursor-pointer"
                value={form.topic}
              >
                <option>Array</option>
                <option>String</option>
                <option>LinkedList</option>
                <option>Stack</option>
                <option>Queue</option>
                <option>Tree</option>
                <option>Graph</option>
                <option>Dynamic Programming</option>
                <option>Greedy</option>
                <option>Binary Search Tree</option>
                <option>Recursion</option>
                <option>Backtracking</option>
              </select>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-300 ml-1">Difficulty</label>
              <select
                name="difficulty"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#0f172a] border border-white/10 focus:border-blue-500/50 outline-none appearance-none cursor-pointer"
                value={form.difficulty}
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-300 ml-1">Status</label>
              <select
                name="status"
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#0f172a] border border-white/10 focus:border-blue-500/50 outline-none appearance-none cursor-pointer"
                value={form.status}
              >
                <option>Pending</option>
                <option>Solved</option>
                <option>Revision</option>
              </select>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-300 ml-1">Date Tracked</label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-[#0f172a] border border-white/10 focus:border-blue-500/50 outline-none cursor-text [color-scheme:dark]"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-8">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-transparent hover:bg-white/5 border border-transparent hover:border-white/10 rounded-xl transition-all font-medium text-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl font-medium shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all hover:scale-105"
          >
            Save Problem
          </button>
        </div>
      </div>
    </div>
  );
}
