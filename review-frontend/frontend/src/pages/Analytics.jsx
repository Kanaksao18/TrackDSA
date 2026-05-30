import { useEffect, useState } from "react";
import API from "../services/api";
import SideBar from "../components/SideBar";
import Navbar from "../components/Navbar";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Activity, Target, Brain, Award, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";

export default function Analytics() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/api/analytics")
      .then((res) => setAnalytics(res.data))
      .catch((err) => console.error("Error fetching analytics:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen bg-[#050b14] text-white overflow-hidden">
        <SideBar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <div className="flex-1 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <div className="text-gray-400 font-medium tracking-wide">Loading analytics...</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Mock data for charts if API doesn't provide it
  const trendData = [
    { name: 'Week 1', score: 45 },
    { name: 'Week 2', score: 52 },
    { name: 'Week 3', score: 58 },
    { name: 'Week 4', score: 65 },
    { name: 'Week 5', score: 70 },
  ];

  const topicData = [
    { name: 'Array', score: 85 },
    { name: 'String', score: 72 },
    { name: 'Tree', score: 55 },
    { name: 'Graph', score: 40 },
    { name: 'DP', score: 48 },
  ];

  const pieData = analytics ? [
    { name: 'DSA', value: analytics.dsaScore },
    { name: 'Subjects', value: analytics.subjectScore },
    { name: 'Interviews', value: analytics.interviewScore },
  ] : [];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b'];

  return (
    <div className="flex h-screen bg-[#050b14] text-white overflow-hidden selection:bg-blue-500/30">
      <div className="sticky top-0 h-screen flex-shrink-0 z-20">
        <SideBar />
      </div>

      <div className="flex-1 flex flex-col relative">
        <div className="absolute top-[10%] left-[20%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="flex-shrink-0 z-10 border-b border-white/5 bg-[#050b14]/80 backdrop-blur-md">
          <Navbar />
        </div>

        <main className="flex-1 overflow-y-auto px-6 py-8 space-y-8 relative z-10 custom-scrollbar">
          <div className="flex items-center gap-4 animate-fade-in">
            <div className="p-3 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
              <Activity className="text-blue-400" size={32} />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Performance Analytics</h1>
              <p className="text-gray-400 mt-1">Deep insights into your preparation journey</p>
            </div>
          </div>

          {!analytics ? (
            <div className="glass-panel p-12 rounded-3xl text-center border-dashed">
              <AlertCircle className="text-gray-600 mx-auto mb-4" size={48} />
              <h3 className="text-xl font-semibold text-gray-300">No data available</h3>
              <p className="text-gray-500 mt-2">Start solving problems and taking mock interviews to see your analytics.</p>
            </div>
          ) : (
            <>
              {/* Top Section */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                
                {/* Score Components */}
                <div className="glass-panel rounded-3xl p-6 sm:p-8 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[50px] rounded-full group-hover:bg-blue-500/20 transition-colors" />
                  
                  <div className="flex items-center gap-3 mb-8">
                    <Target className="text-blue-400" size={24} />
                    <h3 className="text-xl font-bold text-white">Score Components</h3>
                  </div>

                  <div className="space-y-6 relative z-10">
                    <ScoreProgress label="DSA Problems (50% weight)" value={analytics.dsaScore} color="blue" icon={<Brain size={16} />} />
                    <ScoreProgress label="Core Subjects (30% weight)" value={analytics.subjectScore} color="emerald" icon={<Award size={16} />} />
                    <ScoreProgress label="Mock Interviews (20% weight)" value={analytics.interviewScore} color="amber" icon={<Target size={16} />} />
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-end">
                    <div>
                      <h4 className="text-gray-400 font-medium mb-1">Overall Readiness</h4>
                      <div className="flex items-center gap-2 text-sm text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 w-fit">
                        <TrendingUp size={14} /> +5% from last week
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                        {analytics.overallScore}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Donut Chart */}
                <div className="glass-panel rounded-3xl p-6 sm:p-8 flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <PieChart className="text-purple-400" size={24} />
                    <h3 className="text-xl font-bold text-white">Readiness Breakdown</h3>
                  </div>
                  
                  <div className="flex-1 flex flex-col items-center justify-center relative min-h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="50%"
                          innerRadius={80}
                          outerRadius={110}
                          paddingAngle={5}
                          dataKey="value"
                          stroke="none"
                        >
                          {pieData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                          itemStyle={{ color: '#e2e8f0' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-3xl font-bold text-white">{analytics.overallScore}%</span>
                      <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Total</span>
                    </div>
                  </div>

                  <div className="flex justify-center gap-6 mt-4">
                    <LegendItem color="bg-blue-500" label="DSA" value={analytics.dsaScore} />
                    <LegendItem color="bg-emerald-500" label="Subjects" value={analytics.subjectScore} />
                    <LegendItem color="bg-amber-500" label="Interviews" value={analytics.interviewScore} />
                  </div>
                </div>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                
                {/* Topic Strength */}
                <div className="glass-panel rounded-3xl p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Brain className="text-indigo-400" size={24} />
                    <h3 className="text-xl font-bold text-white">Topic Strength</h3>
                  </div>
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={topicData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <Tooltip 
                          cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                          contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                        />
                        <Bar dataKey="score" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                          {topicData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.score > 70 ? '#10b981' : entry.score < 50 ? '#f43f5e' : '#3b82f6'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Weekly Trend */}
                <div className="glass-panel rounded-3xl p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <TrendingUp className="text-emerald-400" size={24} />
                    <h3 className="text-xl font-bold text-white">Progress Trend</h3>
                  </div>
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                        <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#0f172a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                        />
                        <Line 
                          type="monotone" 
                          dataKey="score" 
                          stroke="#10b981" 
                          strokeWidth={3}
                          dot={{ fill: '#10b981', strokeWidth: 2, r: 4, stroke: '#050b14' }}
                          activeDot={{ r: 6, fill: '#10b981', stroke: '#fff' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Strengths & Weaknesses */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-panel rounded-3xl p-6 border-rose-500/10 bg-gradient-to-br from-rose-500/5 to-transparent">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                    <AlertCircle className="text-rose-400" size={20} /> Areas to Improve
                  </h3>
                  <div className="space-y-3">
                    <ProgressItem label="Graph Theory" value={40} color="rose" />
                    <ProgressItem label="Dynamic Programming" value={48} color="rose" />
                  </div>
                </div>

                <div className="glass-panel rounded-3xl p-6 border-emerald-500/10 bg-gradient-to-br from-emerald-500/5 to-transparent">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                    <CheckCircle2 className="text-emerald-400" size={20} /> Your Strengths
                  </h3>
                  <div className="space-y-3">
                    <ProgressItem label="Stack & Queue" value={90} color="emerald" />
                    <ProgressItem label="Arrays" value={85} color="emerald" />
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

/* ===================== COMPONENTS ===================== */

function ScoreProgress({ label, value, color, icon }) {
  const colors = {
    blue: { bg: "bg-blue-500", text: "text-blue-400", light: "bg-blue-500/20" },
    emerald: { bg: "bg-emerald-500", text: "text-emerald-400", light: "bg-emerald-500/20" },
    amber: { bg: "bg-amber-500", text: "text-amber-400", light: "bg-amber-500/20" }
  };

  const selected = colors[color];

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-sm font-medium text-gray-300">
          <span className={`${selected.text}`}>{icon}</span>
          {label}
        </div>
        <span className="text-lg font-bold font-mono text-white">{value}<span className="text-sm text-gray-500 ml-0.5">%</span></span>
      </div>
      <div className="h-3 bg-black/40 rounded-full overflow-hidden border border-white/5 shadow-inner relative">
        <div 
          className={`h-full ${selected.bg} rounded-full transition-all duration-1000 ease-out relative overflow-hidden`} 
          style={{ width: value + "%" }}
        >
          <div className="absolute inset-0 bg-white/20 w-full animate-[shimmer_2s_infinite] -translate-x-full" />
        </div>
      </div>
    </div>
  );
}

function LegendItem({ color, label, value }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="flex items-center gap-2 text-sm text-gray-400 font-medium">
        <span className={`w-3 h-3 rounded-full ${color} shadow-[0_0_8px_currentColor]`} />
        {label}
      </div>
      <span className="font-mono font-bold text-white">{value}%</span>
    </div>
  );
}

function ProgressItem({ label, value, color }) {
  const colors = {
    rose: "bg-rose-500",
    emerald: "bg-emerald-500"
  };

  return (
    <div className="bg-black/20 p-3 rounded-xl border border-white/5">
      <div className="flex justify-between text-sm mb-2">
        <span className="font-medium text-gray-300">{label}</span>
        <span className="font-mono text-gray-400">{value}%</span>
      </div>
      <div className="h-1.5 bg-black/40 rounded-full overflow-hidden">
        <div className={`h-full ${colors[color]} rounded-full`} style={{ width: value + "%" }} />
      </div>
    </div>
  );
}
