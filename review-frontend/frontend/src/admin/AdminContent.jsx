import { useEffect, useState } from "react";
import adminApi from "../services/adminApi";
import AdminLayout from "./AdminLayout";
import { FileText, Plus, Trash2, FolderOpen, Layers, Video, Link as LinkIcon, FileCode, BookOpen } from "lucide-react";

export default function AdminContent() {
  const [subjects, setSubjects] = useState([]);
  const [topics, setTopics] = useState([]);
  const [contents, setContents] = useState([]);

  const [subjectId, setSubjectId] = useState("");
  const [topicId, setTopicId] = useState("");

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [contentType, setContentType] = useState("VIDEO");
  const [url, setUrl] = useState("");

  const [loading, setLoading] = useState(false);

  /* ---------------- Load Subjects ---------------- */

  useEffect(() => {
    adminApi
      .get("/subjects")
      .then((res) => setSubjects(Array.isArray(res.data) ? res.data : []))
      .catch(() => setSubjects([]));
  }, []);

  /* ---------------- Load Topics ---------------- */

  useEffect(() => {
    if (!subjectId) {
      setTopics([]);
      setTopicId("");
      setContents([]);
      return;
    }

    adminApi
      .get(`/subjects/${subjectId}/topics`)
      .then((res) => setTopics(Array.isArray(res.data) ? res.data : []))
      .catch(() => setTopics([]));
  }, [subjectId]);

  /* ---------------- Load Content ---------------- */

  const loadContent = async (id) => {
    if (!id) return setContents([]);

    try {
      const res = await adminApi.get(`/topics/${id}/content`);
      setContents(Array.isArray(res.data) ? res.data : []);
    } catch {
      setContents([]);
    }
  };

  useEffect(() => {
    loadContent(topicId);
  }, [topicId]);

  /* ---------------- Auto Clear Fields ---------------- */

  useEffect(() => {
    if (contentType === "VIDEO" || contentType === "LINK") setContent("");
    else setUrl("");
  }, [contentType]);

  /* ---------------- Add Content ---------------- */

  const addContent = async () => {
    if (!topicId || !title.trim()) {
      alert("Title required");
      return;
    }

    if ((contentType === "THEORY" || contentType === "CODE") && !content.trim()) {
      alert("Text content required");
      return;
    }

    if ((contentType === "VIDEO" || contentType === "LINK") && !url.trim()) {
      alert("URL required");
      return;
    }

    try {
      setLoading(true);

      await adminApi.post(`/topics/${topicId}/content`, {
        title,
        content:
          contentType === "THEORY" || contentType === "CODE"
            ? content
            : null,
        contentType,
        url:
          contentType === "VIDEO" || contentType === "LINK"
            ? url
            : null,
      });

      setTitle("");
      setContent("");
      setUrl("");

      loadContent(topicId);
    } catch (err) {
      console.error("Failed to add content", err);
      alert("Failed to add content");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- Delete Content ---------------- */

  const deleteContent = async (id) => {
    if (!window.confirm("Delete this content?")) return;

    try {
      await adminApi.delete(`/content/${id}`);
      loadContent(topicId);
    } catch (err) {
      console.error("Delete failed", err);
      alert("Failed to delete content");
    }
  };

  /* ---------------- UI ---------------- */

  const getIconForType = (type) => {
    switch(type) {
      case 'VIDEO': return <Video size={16} className="text-rose-400" />;
      case 'LINK': return <LinkIcon size={16} className="text-blue-400" />;
      case 'CODE': return <FileCode size={16} className="text-emerald-400" />;
      case 'THEORY': return <BookOpen size={16} className="text-indigo-400" />;
      default: return <FileText size={16} className="text-gray-400" />;
    }
  };

  return (
    <AdminLayout>
      <div className="flex items-center gap-4 mb-8 animate-fade-in">
        <div className="p-3 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
          <FileText className="text-emerald-400" size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Add Topic Content</h1>
          <p className="text-gray-400 mt-1">Upload videos, theory notes, and code examples</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl">

        {/* Form */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl h-fit">
          <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2 border-b border-white/5 pb-4">
            <Plus size={18} className="text-emerald-400" /> Create Content
          </h2>
          
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Subject</label>
                <div className="relative">
                  <FolderOpen size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                  <select
                    className="w-full p-2.5 pl-10 bg-black/40 border border-white/10 rounded-xl focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all text-white appearance-none outline-none cursor-pointer text-sm"
                    value={subjectId}
                    onChange={(e) => setSubjectId(e.target.value)}
                  >
                    <option value="" disabled className="text-gray-500">Select Subject</option>
                    {subjects.map((s) => (
                      <option key={s.id} value={s.id} className="bg-[#0b1220]">{s.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Topic</label>
                <div className="relative">
                  <Layers size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                  <select
                    className="w-full p-2.5 pl-10 bg-black/40 border border-white/10 rounded-xl focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all text-white appearance-none outline-none disabled:opacity-50 text-sm"
                    value={topicId}
                    onChange={(e) => setTopicId(e.target.value)}
                    disabled={!subjectId}
                  >
                    <option value="" disabled className="text-gray-500">Select Topic</option>
                    {topics.map((t) => (
                      <option key={t.id} value={t.id} className="bg-[#0b1220]">{t.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Title</label>
              <input
                placeholder="Content title..."
                className="w-full p-3 bg-black/40 border border-white/10 rounded-xl focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all text-white placeholder-gray-600 outline-none"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">Content Type</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['VIDEO', 'LINK', 'THEORY', 'CODE'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setContentType(type)}
                    className={`p-2 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 border ${
                      contentType === type 
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' 
                      : 'bg-black/30 border-white/5 text-gray-400 hover:bg-black/50 hover:border-white/10'
                    }`}
                  >
                    {getIconForType(type)}
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="animate-fade-in">
              {(contentType === "VIDEO" || contentType === "LINK") ? (
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">{contentType === "VIDEO" ? "Video URL" : "Resource Link"}</label>
                  <input
                    placeholder="https://..."
                    className="w-full p-3 bg-black/40 border border-white/10 rounded-xl focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all text-white placeholder-gray-600 outline-none"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                  />
                </div>
              ) : (
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">{contentType === "CODE" ? "Code Snippet" : "Theory Content"}</label>
                  <textarea
                    placeholder={contentType === "CODE" ? "Paste code here..." : "Write theory details..."}
                    className={`w-full p-3 bg-black/40 border border-white/10 rounded-xl focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 transition-all text-white placeholder-gray-600 outline-none min-h-[150px] ${contentType === 'CODE' ? 'font-mono text-sm' : ''}`}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                </div>
              )}
            </div>

            <button
              onClick={addContent}
              disabled={loading || !topicId || !title}
              className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-bold py-3 rounded-xl shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <><Plus size={20} /> Add Content to Topic</>
              )}
            </button>
          </div>
        </div>

        {/* Content List */}
        <div className="glass-panel rounded-3xl overflow-hidden flex flex-col h-full min-h-[500px]">
          <div className="p-6 border-b border-white/5 flex justify-between items-center bg-black/20">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <FileText size={18} className="text-emerald-400" /> Topic Materials
            </h2>
            {topicId && (
              <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-sm font-medium">
                {topics.find(t => t.id === topicId)?.name || 'Selected'}
              </div>
            )}
          </div>

          <div className="flex-1 p-6 relative overflow-y-auto custom-scrollbar">
            {!topicId ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                  <Layers className="text-gray-600" size={32} />
                </div>
                <h3 className="text-lg font-bold text-gray-300">Select a Topic</h3>
                <p className="text-sm text-gray-500 mt-2 max-w-sm">Choose a subject and topic to view or add learning materials.</p>
              </div>
            ) : contents.length === 0 ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                  <FileText className="text-gray-600" size={32} />
                </div>
                <h3 className="text-lg font-bold text-gray-300">No Content Found</h3>
                <p className="text-sm text-gray-500 mt-2 max-w-sm">This topic currently has no materials. Add some using the form.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {contents.map((c) => (
                  <div
                    key={c.id}
                    className="group p-4 bg-black/30 border border-white/5 hover:border-emerald-500/30 rounded-2xl flex justify-between items-center transition-all hover:bg-black/40"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2.5 bg-black/40 rounded-xl border border-white/5 flex items-center justify-center">
                        {getIconForType(c.contentType)}
                      </div>
                      <div>
                        <div className="font-bold text-gray-200">{c.title}</div>
                        <div className="text-[10px] font-semibold tracking-wider uppercase mt-1 text-emerald-500">{c.contentType}</div>
                      </div>
                    </div>

                    <button
                      onClick={() => deleteContent(c.id)}
                      className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors flex-shrink-0 opacity-0 group-hover:opacity-100"
                      title="Delete Content"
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
    </AdminLayout>
  );
}
