import { useEffect, useState } from "react";
import adminApi from "../services/adminApi";
import AdminLayout from "./AdminLayout";
import { Layers, Plus, Trash2, ListTree, FolderOpen } from "lucide-react";

export default function AdminTopics() {
  const [subjects, setSubjects] = useState([]);
  const [subjectId, setSubjectId] = useState("");
  const [topicName, setTopicName] = useState("");
  const [topics, setTopics] = useState([]);
  const [loadingSubjects, setLoadingSubjects] = useState(true);
  const [loadingTopics, setLoadingTopics] = useState(false);

  /* ---------------- Load Subjects ---------------- */

  const loadSubjects = async () => {
    try {
      const res = await adminApi.get("/subjects");
      setSubjects(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to load subjects", err);
      setSubjects([]);
    } finally {
      setLoadingSubjects(false);
    }
  };

  /* ---------------- Load Topics ---------------- */

  const loadTopics = async (id) => {
    if (!id) {
      setTopics([]);
      return;
    }

    try {
      setLoadingTopics(true);
      const res = await adminApi.get(`/subjects/${id}/topics`);
      setTopics(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to load topics", err);
      setTopics([]);
    } finally {
      setLoadingTopics(false);
    }
  };

  useEffect(() => {
    loadSubjects();
  }, []);

  useEffect(() => {
    loadTopics(subjectId);
  }, [subjectId]);

  /* ---------------- Add Topic ---------------- */

  const addTopic = async () => {
    if (!subjectId || !topicName.trim()) {
      alert("Select subject and enter topic name");
      return;
    }

    try {
      await adminApi.post(`/subjects/${subjectId}/topics`, { name: topicName });

      setTopicName("");
      await loadTopics(subjectId);
    } catch (err) {
      console.error("Failed to add topic", err);
      alert("Failed to add topic");
    }
  };

  const deleteTopic = async (id) => {
    if (!window.confirm("Delete this topic?")) return;

    try {
      await adminApi.delete(`/topics/${id}`);
      await loadTopics(subjectId); // refresh
    } catch (err) {
      console.error("Failed to delete topic", err);
      alert("Failed to delete topic");
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <AdminLayout>
      <div className="flex items-center gap-4 mb-8 animate-fade-in">
        <div className="p-3 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.15)]">
          <Layers className="text-indigo-400" size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Topics</h1>
          <p className="text-gray-400 mt-1">Organize subject areas into bite-sized topics</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: Add Topic */}
        <div className="lg:col-span-1">
          <div className="glass-panel p-6 rounded-3xl sticky top-8">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Plus size={18} className="text-emerald-400" /> Create Topic
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Select Subject</label>
                {loadingSubjects ? (
                  <div className="p-3 bg-black/40 rounded-xl text-gray-500 text-sm border border-white/5 animate-pulse">Loading subjects...</div>
                ) : (
                  <div className="relative">
                    <FolderOpen size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                    <select
                      className="w-full p-3 pl-10 bg-black/40 border border-white/10 rounded-xl focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all text-white appearance-none outline-none cursor-pointer"
                      value={subjectId}
                      onChange={(e) => setSubjectId(e.target.value)}
                    >
                      <option value="" disabled className="text-gray-500">Choose a subject</option>
                      {subjects.map((s) => (
                        <option key={s.id} value={s.id} className="bg-[#0b1220]">
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Topic Name</label>
                <input
                  placeholder="e.g., Binary Trees"
                  className="w-full p-3 bg-black/40 border border-white/10 rounded-xl focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all text-white placeholder-gray-600 outline-none disabled:opacity-50"
                  value={topicName}
                  onChange={(e) => setTopicName(e.target.value)}
                  disabled={!subjectId}
                />
              </div>

              <button
                onClick={addTopic}
                disabled={!subjectId || !topicName.trim()}
                className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-400 hover:to-purple-400 text-white font-bold py-3 rounded-xl shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus size={20} /> Add Topic
              </button>
            </div>
          </div>
        </div>

        {/* Right: Topic List */}
        <div className="lg:col-span-2">
          <div className="glass-panel rounded-3xl overflow-hidden min-h-[400px] flex flex-col">
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-black/20">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <ListTree size={18} className="text-indigo-400" /> Topics List
              </h2>
              {subjectId && (
                <div className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-lg text-sm font-medium">
                  {subjects.find(s => s.id === subjectId)?.name}
                </div>
              )}
            </div>

            <div className="flex-1 p-6 relative">
              {!subjectId ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                    <FolderOpen className="text-gray-600" size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-300">Select a Subject</h3>
                  <p className="text-sm text-gray-500 mt-2 max-w-sm">Please select a subject from the left panel to view and manage its topics.</p>
                </div>
              ) : loadingTopics ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                  <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4" />
                  Loading topics...
                </div>
              ) : topics.length === 0 ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                    <Layers className="text-gray-600" size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-300">No Topics Found</h3>
                  <p className="text-sm text-gray-500 mt-2 max-w-sm">This subject currently has no topics. Create one using the form.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {topics.map((t) => (
                    <div
                      key={t.id}
                      className="group p-4 bg-black/30 border border-white/5 hover:border-indigo-500/30 rounded-2xl flex justify-between items-center transition-all hover:bg-black/40"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className="w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0" />
                        <span className="font-medium text-gray-200 truncate" title={t.name}>{t.name}</span>
                      </div>

                      <button
                        onClick={() => deleteTopic(t.id)}
                        className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors flex-shrink-0 opacity-0 group-hover:opacity-100"
                        title="Delete Topic"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
