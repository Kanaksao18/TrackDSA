import SideBar from "../components/SideBar";
import Navbar from "../components/Navbar";
import dayjs from "dayjs";
import { useAuthStore } from "../store/authStore";
import { TrendingUp, Code, BookOpen, Award, Activity, Flame, ChevronRight, CheckCircle2 } from "lucide-react";

export default function Dashboard() {
  const { user } = useAuthStore();
  const userName = user?.name || "User";

  return (
    <div className="flex h-screen bg-[#050b14] text-white overflow-hidden selection:bg-blue-500/30">
      {/* Sidebar (static) */}
      <div className="sticky top-0 h-screen flex-shrink-0 z-20">
        <SideBar />
      </div>

      {/* Main Area */}
      <div className="flex-1 flex flex-col relative">
        {/* Background glow effects */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

        {/* Navbar */}
        <div className="flex-shrink-0 z-10 border-b border-white/5 bg-[#050b14]/80 backdrop-blur-md">
          <Navbar />
        </div>

        {/* Scrollable Dashboard */}
        <main className="flex-1 p-6 md:p-8 space-y-8 overflow-y-auto relative z-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 animate-fade-in">
            <div>
              <h1 className="text-3xl font-bold tracking-tight mb-2">
                Welcome back, <span className="text-gradient">{userName}</span>!
              </h1>
              <p className="text-gray-400 text-sm md:text-base">
                Your journey to mastering Data Structures and core CS concepts continues.
              </p>
            </div>
            <button className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl font-medium shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all hover:scale-105 flex items-center gap-2 text-sm">
              <Code size={18} />
              Continue Learning
            </button>
          </div>

          {/* Top Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Placement Readiness */}
            <div className="glass-panel rounded-3xl p-8 flex flex-col items-center justify-center hover-lift relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all duration-500" />

              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="text-blue-400" size={24} />
                <h3 className="text-xl font-semibold">Readiness Score</h3>
              </div>

              <div className="relative w-48 h-48 animate-float">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                  <circle cx="50" cy="50" r="45" fill="none" stroke="url(#gradient)" strokeWidth="8" strokeDasharray="282.7" strokeDashoffset="84.8" className="transition-all duration-1000 ease-out" />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400">70</span>
                  <span className="text-sm font-medium text-blue-400 uppercase tracking-widest mt-1">Score</span>
                </div>
              </div>

              <p className="mt-6 text-sm text-gray-400 text-center">
                Top 15% among your peers. Keep pushing!
              </p>
            </div>

            {/* Stats */}
            <div className="xl:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <StatCard
                icon={<Code className="text-blue-400" size={24} />}
                title="DSA Solved"
                value="124"
                subtitle="Out of 450 tracked"
                badge="+12 this week"
                color="blue"
              />
              <StatCard
                icon={<BookOpen className="text-emerald-400" size={24} />}
                title="CS Fundamentals"
                value="66%"
                subtitle="Average progress"
                badge="+5% this week"
                color="emerald"
              />
              <StatCard
                icon={<Award className="text-amber-400" size={24} />}
                title="Mock Interviews"
                value="4"
                subtitle="Sessions completed"
                badge="1 upcoming"
                color="amber"
              />
              <StatCard
                icon={<Flame className="text-rose-400" size={24} />}
                title="Current Streak"
                value="12"
                subtitle="Days active"
                badge="Personal best!"
                color="rose"
              />
            </div>
          </div>

          {/* GitHub-style Activity */}
          <ActivityOverview />

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-6">
            <GlassCard title="Recent Problems" icon={<Activity size={20} className="text-blue-400" />}>
              <div className="space-y-4">
                <Row label="Two Sum" meta="Array • Easy" isNew />
                <Row label="Longest Substring" meta="String • Medium" />
                <Row label="Merge K Sorted Lists" meta="Linked List • Hard" />
                <Row label="Valid Parentheses" meta="Stack • Easy" />
              </div>
              <button className="w-full mt-4 py-2 text-sm text-blue-400 hover:text-blue-300 flex items-center justify-center gap-1 group transition-colors">
                View all history <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </GlassCard>

            <GlassCard title="Subject Progress" icon={<BookOpen size={20} className="text-emerald-400" />}>
              <div className="space-y-5">
                <Progress label="Operating Systems" value={75} color="bg-emerald-500" />
                <Progress label="Database Management" value={60} color="bg-blue-500" />
                <Progress label="Computer Networks" value={45} color="bg-amber-500" />
                <Progress label="Object Oriented Prog." value={85} color="bg-purple-500" />
              </div>
            </GlassCard>

            <GlassCard title="Recent Interviews" icon={<Award size={20} className="text-amber-400" />}>
              <div className="space-y-4">
                <Score label="Google Mock" date="2 days ago" score="85%" color="text-emerald-400" />
                <Score label="Microsoft Mock" date="1 week ago" score="78%" color="text-amber-400" />
                <Score label="Amazon Mock" date="2 weeks ago" score="90%" color="text-emerald-400" />
              </div>
              <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20">
                <p className="text-sm text-amber-200">Next interview scheduled for tomorrow at 10:00 AM.</p>
              </div>
            </GlassCard>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ================= Activity Overview ================= */

function ActivityOverview() {
  const today = dayjs();
  const startDate = today.subtract(11, "month").startOf("week");

  const days = [];
  let date = startDate;

  while (date.isBefore(today)) {
    days.push({
      date,
      count: Math.floor(Math.random() * 6),
    });
    date = date.add(1, "day");
  }

  const weeks = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  const color = (c) =>
    c === 0
      ? "bg-white/5 border border-white/5"
      : c < 2
        ? "bg-blue-900/50 border border-blue-800/50"
        : c < 4
          ? "bg-blue-600 border border-blue-500"
          : "bg-blue-400 border border-blue-300 shadow-[0_0_8px_rgba(96,165,250,0.6)]";

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Activity className="text-blue-400" size={24} />
            Activity Overview
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            284 submissions in the past year
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
          <span>Less</span>
          <div className="w-3 h-3 rounded-sm bg-white/5 border border-white/5" />
          <div className="w-3 h-3 rounded-sm bg-blue-900/50 border border-blue-800/50" />
          <div className="w-3 h-3 rounded-sm bg-blue-600 border border-blue-500" />
          <div className="w-3 h-3 rounded-sm bg-blue-400 border border-blue-300" />
          <span>More</span>
        </div>
      </div>

      <div className="overflow-x-auto pb-4 custom-scrollbar">
        <div className="min-w-[800px]">
          <div className="flex ml-8 mb-2 text-xs text-gray-400 font-medium">
            {weeks.map((w, i) =>
              w[0]?.date.date() <= 7 ? (
                <div key={i} className="w-[14px] mr-[3px]">{w[0].date.format("MMM")}</div>
              ) : (
                <div key={i} className="w-[14px] mr-[3px]" />
              )
            )}
          </div>

          <div className="flex">
            <div className="flex flex-col justify-between text-xs text-gray-400 mr-3 font-medium py-1">
              {["Mon", "Wed", "Fri"].map((d) => (
                <div key={d} className="h-[14px] leading-[14px]">{d}</div>
              ))}
            </div>

            <div className="flex gap-[3px]">
              {weeks.map((week, i) => (
                <div key={i} className="flex flex-col gap-[3px]">
                  {week.map((day, j) => (
                    <div
                      key={j}
                      title={`${day.date.format("DD MMM YYYY")} : ${day.count} submissions`}
                      className={`w-[14px] h-[14px] rounded-[3px] transition-all hover:scale-125 hover:z-10 cursor-pointer ${color(day.count)}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= Helpers ================= */

function StatCard({ icon, title, value, subtitle, badge, color }) {
  const colorMap = {
    blue: "from-blue-500/20 to-blue-600/5 border-blue-500/20 text-blue-400",
    emerald: "from-emerald-500/20 to-emerald-600/5 border-emerald-500/20 text-emerald-400",
    amber: "from-amber-500/20 to-amber-600/5 border-amber-500/20 text-amber-400",
    rose: "from-rose-500/20 to-rose-600/5 border-rose-500/20 text-rose-400"
  };

  const bgGradient = colorMap[color].split(' ').slice(0, 3).join(' ');
  const textColor = colorMap[color].split(' ')[3];

  return (
    <div className={`rounded-3xl bg-gradient-to-br ${bgGradient} border p-6 hover-lift relative overflow-hidden group`}>
      <div className="absolute -right-6 -top-6 w-24 h-24 bg-white/5 rounded-full blur-xl group-hover:bg-white/10 transition-colors" />

      <div className="flex justify-between items-start mb-4">
        <div className="p-2.5 bg-white/5 rounded-xl border border-white/5 backdrop-blur-sm">
          {icon}
        </div>
        {badge && (
          <span className={`text-xs font-medium bg-white/10 ${textColor} px-2.5 py-1 rounded-full border border-white/5`}>
            {badge}
          </span>
        )}
      </div>
      <div className="mt-4 text-4xl font-bold tracking-tight text-white drop-shadow-sm">{value}</div>
      <div className="text-sm text-gray-300 font-medium mt-1">{title}</div>
      <div className="text-xs text-gray-500 mt-2">{subtitle}</div>
    </div>
  );
}

function GlassCard({ title, icon, children }) {
  return (
    <div className="glass-panel rounded-3xl p-6 lg:p-8 flex flex-col h-full transition-transform duration-300">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
        <div className="p-2 bg-white/5 rounded-lg border border-white/5">
          {icon}
        </div>
        <h3 className="text-lg font-semibold tracking-wide">{title}</h3>
      </div>
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}

function Row({ label, meta, isNew }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 group cursor-pointer">
      <div className="flex items-center gap-3">
        <CheckCircle2 className="text-emerald-500/80 group-hover:text-emerald-400 transition-colors" size={18} />
        <div>
          <p className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors flex items-center gap-2">
            {label}
            {isNew && <span className="text-[10px] uppercase tracking-wider bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded">New</span>}
          </p>
          <p className="text-xs text-gray-500">{meta}</p>
        </div>
      </div>
    </div>
  );
}

function Progress({ label, value, color }) {
  return (
    <div className="group">
      <div className="flex justify-between text-sm mb-2">
        <span className="font-medium text-gray-300 group-hover:text-white transition-colors">{label}</span>
        <span className="text-gray-400 font-mono text-xs">{value}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
        <div
          className={`h-full ${color} rounded-full relative overflow-hidden`}
          style={{ width: value + "%" }} 
        >
        <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite] -translate-x-full" />
      </div>
    </div>
    </div >
  );
}

function Score({ label, date, score, color }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
      <div>
        <p className="text-sm font-medium text-gray-200">{label}</p>
        <p className="text-xs text-gray-500">{date}</p>
      </div>
      <div className={`text-lg font-bold ${color} drop-shadow-[0_0_8px_rgba(52,211,153,0.3)]`}>
        {score}
      </div>
    </div>
  );
}
