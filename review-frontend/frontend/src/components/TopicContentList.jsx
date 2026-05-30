import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import { CheckCircle2, Circle, PlayCircle, FileText, Link as LinkIcon, FileCode, ChevronRight } from "lucide-react";

export default function TopicContentList({ topicId, onProgressChange }) {
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/api/topics/${topicId}/content`)
      .then(res => setContents(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [topicId]);

  const toggleCompletion = async (contentId, completed) => {
    try {
      // Optimistic UI update
      setContents(prev =>
        prev.map(c =>
          c.id === contentId ? { ...c, completed } : c
        )
      );

      await API.post(
        `/api/progress/content/${contentId}`,
        null,
        { params: { completed } }
      );

      // Notify parent to refresh analytics/progress
      onProgressChange?.();

    } catch (err) {
      console.error(err);
      // rollback on failure
      setContents(prev =>
        prev.map(c =>
          c.id === contentId ? { ...c, completed: !completed } : c
        )
      );
    }
  };

  const getIcon = (type) => {
    switch(type) {
      case 'VIDEO': return <PlayCircle size={16} className="text-rose-400" />;
      case 'LINK': return <LinkIcon size={16} className="text-blue-400" />;
      case 'CODE': return <FileCode size={16} className="text-emerald-400" />;
      case 'THEORY': return <FileText size={16} className="text-purple-400" />;
      default: return <FileText size={16} className="text-gray-400" />;
    }
  };

  if (loading) return (
    <div className="flex justify-center items-center py-6">
      <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (contents.length === 0) return (
    <div className="text-center py-6 text-gray-500 text-sm italic bg-black/20 rounded-xl border border-white/5">
      No learning materials added yet.
    </div>
  );

  return (
    <div className="space-y-2">
      {contents.map(content => (
        <div
          key={content.id}
          className={`group flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${
            content.completed 
              ? "bg-emerald-500/5 border-emerald-500/20" 
              : "bg-black/40 border-white/5 hover:bg-black/60 hover:border-white/10"
          }`}
        >
          <div className="flex items-center gap-3 overflow-hidden">
            <button 
              onClick={() => toggleCompletion(content.id, !content.completed)}
              className="flex-shrink-0 transition-transform active:scale-90 focus:outline-none"
            >
              {content.completed ? (
                <CheckCircle2 className="text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" size={20} />
              ) : (
                <Circle className="text-gray-500 group-hover:text-blue-400 transition-colors" size={20} />
              )}
            </button>

            <div className="flex items-center gap-2 overflow-hidden">
              <div className="p-1.5 bg-white/5 rounded-lg border border-white/10">
                {getIcon(content.contentType)}
              </div>
              <div>
                <p className={`font-medium truncate transition-colors ${content.completed ? 'text-gray-300' : 'text-gray-200 group-hover:text-white'}`}>
                  {content.title}
                </p>
                <div className="flex items-center gap-2 text-xs">
                  <span className={`font-semibold tracking-wider uppercase ${
                    content.contentType === 'VIDEO' ? 'text-rose-500/80' :
                    content.contentType === 'CODE' ? 'text-emerald-500/80' :
                    content.contentType === 'THEORY' ? 'text-purple-500/80' :
                    'text-blue-500/80'
                  }`}>
                    {content.contentType}
                  </span>
                  {content.difficulty && (
                    <>
                      <span className="text-gray-600">•</span>
                      <span className={`${
                        content.difficulty === 'EASY' ? 'text-green-400' :
                        content.difficulty === 'MEDIUM' ? 'text-yellow-400' :
                        'text-red-400'
                      }`}>
                        {content.difficulty}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          <Link
            to={`/content/${content.id}`}
            className="flex-shrink-0 p-2 text-gray-500 hover:text-blue-400 bg-white/5 hover:bg-blue-500/10 rounded-lg transition-all opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0"
            title="View Content"
          >
            <ChevronRight size={18} />
          </Link>
        </div>
      ))}
    </div>
  );
}
