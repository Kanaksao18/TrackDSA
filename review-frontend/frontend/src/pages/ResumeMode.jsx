import SideBar from "../components/SideBar";
import Navbar from "../components/Navbar";
import { Download, Share2, Award, Zap, BookOpen, MessageSquare, CheckCircle2, ChevronRight, Sparkles } from "lucide-react";

export default function ResumeMode() {
  return (
    <div className="flex h-screen bg-[#050b14] text-white overflow-hidden selection:bg-cyan-500/30">
      {/* Sidebar */}
      <div className="sticky top-0 h-screen flex-shrink-0 z-20">
        <SideBar />
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col relative">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[20%] left-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex-shrink-0 z-10 border-b border-white/5 bg-[#050b14]/80 backdrop-blur-md">
          <Navbar />
        </div>

        <main className="flex-1 overflow-y-auto px-6 py-8 space-y-8 relative z-10 custom-scrollbar">
          {/* Header */}
          <div className="flex items-center gap-4 animate-fade-in">
            <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <Award className="text-cyan-400" size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Resume Mode</h1>
              <p className="text-gray-400 mt-1">Showcase your placement readiness to recruiters</p>
            </div>
          </div>

          {/* Placement Ready Banner */}
          <div className="relative rounded-3xl p-[1px] bg-gradient-to-r from-cyan-500 to-purple-500 animate-pulse-glow hover-lift overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 mix-blend-overlay" />
            <div className="relative bg-[#050b14] rounded-[23px] p-8 md:p-12 text-center h-full w-full">
              <div className="absolute top-0 right-0 p-8">
                <Sparkles className="text-yellow-400/50 animate-pulse" size={48} />
              </div>
              <div className="absolute bottom-0 left-0 p-8">
                <Sparkles className="text-cyan-400/50 animate-pulse" size={32} />
              </div>

              <div className="flex justify-center mb-6 relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.3)] border-4 border-[#050b14]">
                  <span className="text-4xl">🎖️</span>
                </div>
                <div className="absolute -bottom-2 bg-emerald-500 text-white text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full border-2 border-[#050b14]">
                  Verified
                </div>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
                Placement Ready! 🎉
              </h2>

              <p className="text-gray-300 mt-2 max-w-xl mx-auto text-lg">
                Congratulations! You've achieved placement readiness. Your
                consistent effort in DSA, core subjects, and interviews has paid off.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
                <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all hover:scale-105 flex items-center justify-center gap-2">
                  <Download size={20} /> Download Summary
                </button>
                <button className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all font-medium flex items-center justify-center gap-2">
                  <Share2 size={20} /> Share Profile
                </button>
              </div>
            </div>
          </div>

          {/* Profile Preview */}
          <section className="space-y-6 pt-4">
            <div className="flex justify-between items-end border-b border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">Profile Preview</h3>
                <p className="text-sm text-gray-400 mt-1">This is how recruiters see your profile</p>
              </div>
              <button className="text-cyan-400 text-sm border border-cyan-400/30 hover:bg-cyan-400/10 px-4 py-2 rounded-xl transition-colors font-medium flex items-center gap-1">
                Public View <ChevronRight size={16} />
              </button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Left Card */}
              <div className="glass-panel rounded-3xl p-8 flex flex-col items-center relative overflow-hidden group">
                <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-br from-blue-600 to-purple-600 opacity-20 group-hover:opacity-30 transition-opacity" />
                
                <div className="relative mt-4">
                  <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-4xl font-bold shadow-xl border-4 border-[#050b14] rotate-3 group-hover:rotate-0 transition-transform">
                    R
                  </div>
                  <div className="absolute -bottom-3 -right-3 bg-emerald-500 text-white p-1.5 rounded-full border-4 border-[#050b14]">
                    <CheckCircle2 size={16} />
                  </div>
                </div>

                <div className="text-center mt-6 relative z-10">
                  <h4 className="text-2xl font-bold tracking-tight text-white">Rahul Sharma</h4>
                  <p className="text-cyan-400 font-medium mt-1">Software Engineer</p>
                  <p className="text-gray-400 text-sm mt-2 flex items-center justify-center gap-1">
                    rahul.sharma@example.com
                  </p>
                </div>

                {/* Score Ring */}
                <div className="relative w-40 h-40 mt-10">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="80" cy="80" r="70" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                    <circle 
                      cx="80" cy="80" r="70" fill="none" 
                      stroke="url(#gradient)" 
                      strokeWidth="12" 
                      strokeDasharray="440" 
                      strokeDashoffset="132" /* 440 - (440 * 70) / 100 */
                      strokeLinecap="round" 
                      className="drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-white">70</span>
                    <span className="text-xs uppercase tracking-wider text-gray-400 font-bold mt-1">Readiness</span>
                  </div>
                </div>
                
                <div className="mt-8 w-full space-y-3">
                  <div className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-2">Skills Summary</div>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {["Java", "React", "Spring Boot", "SQL", "DSA"].map(skill => (
                      <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Cards */}
              <div className="xl:col-span-2 space-y-6">
                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <StatCard value="6" label="Problems Solved" icon={<Zap size={20} />} color="blue" />
                  <StatCard value="66%" label="Subject Coverage" icon={<BookOpen size={20} />} color="emerald" />
                  <StatCard value="4" label="Mock Interviews" icon={<MessageSquare size={20} />} color="amber" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Strong Topics */}
                  <div className="glass-panel rounded-3xl p-6 sm:p-8">
                    <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
                      <Zap className="text-yellow-400" size={20} />
                      <h4 className="font-bold text-lg text-white">Strong Topics</h4>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {[
                        "Array",
                        "Stack",
                        "String",
                        "Hashing",
                        "OOPs",
                        "OS",
                      ].map((t) => (
                        <span
                          key={t}
                          className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium flex items-center gap-1.5 transition-colors hover:bg-emerald-500/20"
                        >
                          <CheckCircle2 size={14} /> {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Subject Proficiency */}
                  <div className="glass-panel rounded-3xl p-6 sm:p-8">
                    <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4">
                      <BookOpen className="text-blue-400" size={20} />
                      <h4 className="font-bold text-lg text-white">Subject Proficiency</h4>
                    </div>
                    
                    <div className="space-y-5">
                      <Progress label="Operating Systems" value={75} color="emerald" />
                      <Progress label="Database Mgt" value={60} color="amber" />
                      <Progress label="Computer Networks" value={45} color="rose" />
                      <Progress label="Object Oriented Prog" value={85} color="emerald" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

/* ---------------- Components ---------------- */

function StatCard({ value, label, icon, color }) {
  const colors = {
    blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  };

  return (
    <div className="glass-panel rounded-2xl p-5 flex flex-col justify-between hover-lift transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2.5 rounded-xl border ${colors[color]} group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
      </div>
      <div>
        <div className="text-3xl font-bold font-mono tracking-tight text-white mb-1">{value}</div>
        <div className="text-sm font-medium text-gray-400 uppercase tracking-wider">{label}</div>
      </div>
    </div>
  );
}

function Progress({ label, value, color }) {
  const colors = {
    emerald: "bg-emerald-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500"
  };

  return (
    <div>
      <div className="flex justify-between text-sm mb-2 font-medium">
        <span className="text-gray-300">{label}</span>
        <span className="text-gray-400 font-mono">{value}%</span>
      </div>
      <div className="h-2 rounded-full bg-black/40 border border-white/5 overflow-hidden">
        <div
          className={`h-full rounded-full ${colors[color]} relative overflow-hidden`}
          style={{ width: value + "%" }}
        >
          <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite] -translate-x-full" />
        </div>
      </div>
    </div>
  );
}
