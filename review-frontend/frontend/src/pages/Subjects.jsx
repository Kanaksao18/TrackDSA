import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SideBar from "../components/SideBar";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { BookOpen, ChevronDown, ChevronUp, FileText, Video, GraduationCap, Layout, BookMarked, Layers } from "lucide-react";

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    API.get("/api/progress/subjects")
      .then((res) => setSubjects(res.data || []))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <div className="flex h-screen bg-[#050b14] text-white">
        <SideBar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <div className="flex-1 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <div className="text-gray-400 font-medium tracking-wide">Loading subjects...</div>
            </div>
          </div>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="flex h-screen bg-[#050b14] text-white">
        <SideBar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <div className="flex-1 flex items-center justify-center">
            <div className="glass-panel p-8 rounded-3xl text-center border-red-500/20 bg-red-500/5 max-w-md">
              <div className="w-16 h-16 bg-red-500/10 text-red-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen size={32} />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Failed to load subjects</h2>
              <p className="text-gray-400 text-sm">There was an error fetching your learning path data. Please try again later.</p>
            </div>
          </div>
        </div>
      </div>
    );

  return (
    <div className="flex h-screen bg-[#050b14] text-white overflow-hidden selection:bg-blue-500/30">
      <div className="sticky top-0 h-screen flex-shrink-0 z-20">
        <SideBar />
      </div>

      <div className="flex-1 flex flex-col relative">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="flex-shrink-0 z-10 border-b border-white/5 bg-[#050b14]/80 backdrop-blur-md">
          <Navbar />
        </div>

        <main className="flex-1 px-6 md:px-8 py-8 space-y-8 overflow-y-auto relative z-10 custom-scrollbar">
          <div className="flex items-center gap-4 animate-fade-in">
            <div className="p-3 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
              <GraduationCap className="text-blue-400" size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Your Learning Path</h1>
              <p className="text-gray-400 mt-1">
                Master core CS fundamentals structured by topic
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 pb-6">
            {subjects.length > 0 ? (
              subjects.map((s) => (
                <SubjectCard key={s.subjectId} subject={s} />
              ))
            ) : (
              <div className="xl:col-span-2 glass-panel p-12 rounded-3xl text-center border-dashed">
                <Layout className="text-gray-600 mx-auto mb-4" size={48} />
                <h3 className="text-xl font-semibold text-gray-300">No subjects available</h3>
                <p className="text-gray-500 mt-2">Subjects and topics will appear here once they are added by an admin.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

/* ---------------- Subject Card ---------------- */

function SubjectCard({ subject }) {
  const [open, setOpen] = useState(false);

  const status =
    subject.progress >= 75
      ? { label: "Strong", color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" }
      : subject.progress >= 40
      ? { label: "Average", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" }
      : { label: "Needs Work", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" };

  return (
    <div className={`glass-panel rounded-3xl transition-all duration-300 overflow-hidden ${open ? 'ring-1 ring-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]' : 'hover:border-white/20'}`}>
      <div
        onClick={() => setOpen(!open)}
        className="p-6 cursor-pointer flex justify-between items-center group relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="flex items-center gap-4 relative z-10">
          <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:bg-white/10 transition-colors">
            <BookMarked className="text-indigo-400" size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-blue-300 transition-colors">{subject.subject}</h3>
            <div className="flex items-center gap-2 mt-1.5">
              <span className={`text-xs px-2 py-0.5 rounded-md border font-medium tracking-wide uppercase ${status.color} ${status.bg} ${status.border}`}>
                {status.label}
              </span>
              <span className="text-xs text-gray-500 font-medium">
                {subject.topics?.length || 0} Topics
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6 relative z-10">
          <div className="text-right">
            <div className="flex items-baseline gap-1 justify-end">
              <span className="text-2xl font-bold font-mono">{subject.progress}</span>
              <span className="text-gray-400 text-sm">%</span>
            </div>
            <div className="text-xs text-gray-500 font-medium mt-0.5 tracking-wider">COMPLETED</div>
          </div>
          <div className={`p-2 rounded-full transition-colors ${open ? 'bg-white/10 text-white' : 'bg-transparent text-gray-500 group-hover:text-white group-hover:bg-white/5'}`}>
            {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </div>
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="h-2.5 bg-black/40 rounded-full overflow-hidden border border-white/5 shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
            style={{ width: subject.progress + "%" }}
          >
            <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite] -translate-x-full" />
          </div>
        </div>
      </div>

      {open && (
        <div className="bg-black/20 border-t border-white/5 p-4 sm:p-6 space-y-3 animate-fade-in max-h-[400px] overflow-y-auto custom-scrollbar">
          {(!subject.topics || subject.topics.length === 0) ? (
            <div className="text-center py-6">
              <Layers className="text-gray-600 mx-auto mb-2" size={32} />
              <p className="text-gray-400 text-sm font-medium">No topics available yet</p>
            </div>
          ) : (
            subject.topics.map((t) => (
              <TopicRow key={t.topicId} topic={t} />
            ))
          )}
        </div>
      )}
    </div>
  );
}

/* ---------------- Topic Row ---------------- */

function TopicRow({ topic }) {
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadContent = async () => {
    setLoading(true);
    try {
      const res = await API.get(`/api/topics/${topic.topicId}/content`);
      setContent(res.data || []);
    } catch {
      setContent([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/5 rounded-2xl border border-white/5 overflow-hidden transition-all duration-300">
      <div
        onClick={() => {
          setOpen(!open);
          if (!open && content.length === 0) loadContent();
        }}
        className={`flex items-center justify-between p-4 cursor-pointer hover:bg-white/[0.02] transition-colors ${open ? 'bg-white/[0.02]' : ''}`}
      >
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
          <span className="text-[15px] font-medium text-gray-200">{topic.topic}</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-16 h-1.5 bg-black/40 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-400 rounded-full"
                style={{ width: topic.progress + "%" }}
              />
            </div>
            <span className="text-xs font-mono text-gray-400 w-8">{topic.progress}%</span>
          </div>
          <div className={`text-gray-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}>
            <ChevronDown size={16} />
          </div>
        </div>
      </div>

      {open && (
        <div className="bg-black/30 p-3 border-t border-white/5">
          {loading ? (
            <div className="flex items-center justify-center py-4 gap-2 text-sm text-gray-400">
              <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              Loading content...
            </div>
          ) : content.length === 0 ? (
            <div className="text-center py-4 text-gray-500 text-sm">
              No learning materials added yet.
            </div>
          ) : (
            <div className="space-y-2">
              {content.map((c) => (
                <Link
                  to={`/content/${c.id}`}
                  key={c.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    {c.contentType?.toLowerCase().includes('video') ? (
                      <div className="p-1.5 bg-rose-500/10 text-rose-400 rounded-lg group-hover:bg-rose-500/20 transition-colors">
                        <Video size={16} />
                      </div>
                    ) : (
                      <div className="p-1.5 bg-blue-500/10 text-blue-400 rounded-lg group-hover:bg-blue-500/20 transition-colors">
                        <FileText size={16} />
                      </div>
                    )}
                    <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{c.title}</span>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-1 bg-black/40 text-gray-400 rounded-md border border-white/5">
                    {c.contentType}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
