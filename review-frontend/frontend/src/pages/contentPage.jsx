import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import SideBar from "../components/SideBar";
import { PlayCircle, FileText, Link as LinkIcon, FileCode, CheckCircle2, Clock, ChevronLeft } from "lucide-react";

export default function ContentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        // Fallback to fetch content details if there's an endpoint
        // For now, we simulate fetching based on standard structure
        const res = await API.get(`/content/${id}`);
        setContent(res.data);
      } catch (e) {
        console.error("Failed to load content details", e);
      } finally {
        setLoading(false);
      }
    };
    
    fetchContent();

    timerRef.current = setTimeout(() => {
      markCompleted();
    }, 15 * 60 * 1000); // 15 min auto complete

    return () => clearTimeout(timerRef.current);
  }, [id]);

  const markCompleted = async () => {
    if (completed) return;
    try {
      await API.post(`/api/progress/content/${id}/auto-complete`);
      setCompleted(true);
    } catch (e) {
      console.error("Progress update failed", e);
    }
  };

  const getIcon = (type) => {
    switch(type) {
      case 'VIDEO': return <PlayCircle size={24} className="text-rose-400" />;
      case 'LINK': return <LinkIcon size={24} className="text-blue-400" />;
      case 'CODE': return <FileCode size={24} className="text-emerald-400" />;
      case 'THEORY': return <FileText size={24} className="text-purple-400" />;
      default: return <FileText size={24} className="text-gray-400" />;
    }
  };

  const renderContent = () => {
    if (!content) return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <FileText size={48} className="mb-4 opacity-50" />
        <p>Content could not be loaded.</p>
      </div>
    );

    switch(content.contentType) {
      case 'VIDEO':
        // Basic YouTube extract logic
        let embedUrl = content.url;
        if (embedUrl?.includes('youtube.com/watch?v=')) {
          embedUrl = embedUrl.replace('watch?v=', 'embed/');
        } else if (embedUrl?.includes('youtu.be/')) {
          embedUrl = embedUrl.replace('youtu.be/', 'youtube.com/embed/');
        }
        
        return (
          <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10 bg-black/50 shadow-2xl relative group">
            {embedUrl ? (
              <iframe 
                src={embedUrl} 
                className="w-full h-full absolute inset-0" 
                allowFullScreen 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              ></iframe>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                Invalid video URL
              </div>
            )}
          </div>
        );
      case 'THEORY':
        return (
          <div className="bg-black/30 border border-white/10 rounded-2xl p-8 prose prose-invert max-w-none">
            {content.content?.split('\n').map((paragraph, i) => (
              <p key={i} className="text-gray-300 leading-relaxed mb-4">{paragraph}</p>
            ))}
          </div>
        );
      case 'CODE':
        return (
          <div className="bg-[#0d1117] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
            <div className="flex items-center gap-2 px-4 py-3 bg-black/40 border-b border-white/5">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <pre className="p-6 overflow-x-auto text-sm font-mono text-emerald-400">
              <code>{content.content}</code>
            </pre>
          </div>
        );
      case 'LINK':
        return (
          <div className="flex flex-col items-center justify-center py-16 bg-blue-500/5 border border-blue-500/20 rounded-2xl border-dashed">
            <LinkIcon size={48} className="text-blue-400 mb-6" />
            <h3 className="text-xl font-bold text-white mb-2">External Resource</h3>
            <p className="text-gray-400 mb-6 text-center max-w-md">
              This content is hosted on an external platform. Click the button below to open it in a new tab.
            </p>
            <a 
              href={content.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-xl shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all flex items-center gap-2"
            >
              Open Resource <LinkIcon size={16} />
            </a>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-[#050b14] text-white overflow-hidden selection:bg-purple-500/30">
      <div className="sticky top-0 h-screen flex-shrink-0 z-20">
        <SideBar />
      </div>

      <div className="flex-1 flex flex-col relative">
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none" />

        <div className="flex-shrink-0 z-10 border-b border-white/5 bg-[#050b14]/80 backdrop-blur-md">
          <Navbar />
        </div>

        <main className="flex-1 overflow-y-auto p-6 md:p-8 relative z-10 custom-scrollbar">
          <div className="max-w-5xl mx-auto">
            
            {/* Header */}
            <div className="mb-8 flex items-center justify-between">
              <button 
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors bg-white/5 px-4 py-2 rounded-xl border border-white/10 hover:bg-white/10"
              >
                <ChevronLeft size={18} /> Back to Topics
              </button>
              
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-400 bg-black/40 px-4 py-2 rounded-xl border border-white/5">
                  <Clock size={16} className="text-blue-400" />
                  Auto-completes in 15m
                </div>
                {completed ? (
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/20">
                    <CheckCircle2 size={16} />
                    Completed
                  </div>
                ) : (
                  <button 
                    onClick={markCompleted}
                    className="flex items-center gap-2 text-sm font-bold text-white bg-white/10 hover:bg-emerald-500/20 hover:text-emerald-400 px-4 py-2 rounded-xl border border-white/10 hover:border-emerald-500/30 transition-all"
                  >
                    <CheckCircle2 size={16} />
                    Mark as Done
                  </button>
                )}
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-32">
                <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-gray-400 font-medium">Loading content details...</p>
              </div>
            ) : (
              <div className="animate-fade-in space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {getIcon(content?.contentType)}
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-1">
                      {content?.contentType || 'Learning Material'}
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                      {content?.title || 'Content Title'}
                    </h1>
                  </div>
                </div>

                {/* Main Content Player area */}
                <div className="mt-8">
                  {renderContent()}
                </div>
                
                {/* Meta details footer */}
                <div className="flex justify-between items-center pt-8 border-t border-white/10 text-sm text-gray-500">
                  <span>Content ID: {id}</span>
                  <span>PrepPilot Learning Track</span>
                </div>
              </div>
            )}
            
          </div>
        </main>
      </div>
    </div>
  );
}
