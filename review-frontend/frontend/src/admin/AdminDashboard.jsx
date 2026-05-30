import { useEffect, useState } from "react";
import adminApi from "../services/adminApi";
import AdminLayout from "./AdminLayout";
import { LayoutDashboard, Users, BookOpen, Layers, FileText, Activity } from "lucide-react";

export default function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    adminApi
      .get("/analytics")
      .then(res => setData(res.data))
      .catch(err => {
        console.error("Admin analytics error", err);
        setData({});
      });
  }, []);

  if (!data) {
    return (
      <AdminLayout>
        <div className="flex h-full items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
            <div className="text-gray-400 font-medium tracking-wide">Loading dashboard...</div>
          </div>
        </div>
      </AdminLayout>
    );
  }

  // ✅ SAFE DEFAULTS
  const {
    subjects = 0,
    topics = 0,
    contents = 0,
    users = 0,
    contentTypeCount = {}
  } = data;

  return (
    <AdminLayout>
      <div className="flex items-center gap-4 mb-8 animate-fade-in">
        <div className="p-3 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-2xl border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.15)]">
          <LayoutDashboard className="text-purple-400" size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Overview</h1>
          <p className="text-gray-400 mt-1">Platform statistics and content distribution</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8 animate-fade-in">
        <StatCard title="Total Subjects" value={subjects} icon={<BookOpen size={24} />} color="blue" />
        <StatCard title="Total Topics" value={topics} icon={<Layers size={24} />} color="indigo" />
        <StatCard title="Total Contents" value={contents} icon={<FileText size={24} />} color="emerald" />
        <StatCard title="Total Users" value={users} icon={<Users size={24} />} color="purple" />
      </div>

      {/* Content Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-8 rounded-3xl animate-fade-in">
          <div className="flex items-center gap-3 mb-6">
            <Activity className="text-pink-400" size={24} />
            <h3 className="text-xl font-bold text-white">
              Content Distribution
            </h3>
          </div>

          {Object.keys(contentTypeCount).length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 border border-dashed border-white/10 rounded-2xl bg-black/20">
              <FileText className="text-gray-600 mb-2" size={32} />
              <p className="text-gray-400 text-sm font-medium">
                No content data available
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {Object.entries(contentTypeCount).map(
                ([type, count], index) => {
                  const colors = ['bg-blue-500', 'bg-indigo-500', 'bg-purple-500', 'bg-pink-500', 'bg-emerald-500'];
                  const colorClass = colors[index % colors.length];
                  // Calculate mock percentage for visual bar
                  const total = Object.values(contentTypeCount).reduce((a, b) => a + b, 0);
                  const percentage = Math.round((count / (total || 1)) * 100);
                  
                  return (
                    <div key={type} className="group">
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm font-medium text-gray-300 capitalize">{type}</span>
                        <div className="flex items-baseline gap-1">
                          <span className="font-bold text-white">{count}</span>
                          <span className="text-xs text-gray-500">items</span>
                        </div>
                      </div>
                      <div className="h-2 bg-black/40 rounded-full overflow-hidden border border-white/5">
                        <div 
                          className={`h-full ${colorClass} rounded-full group-hover:opacity-80 transition-opacity`} 
                          style={{ width: Math.max(percentage, 2) + "%" }}
                        />
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

function StatCard({ title, value, icon, color }) {
  const colors = {
    blue: "from-blue-500/10 to-transparent border-blue-500/20 text-blue-400",
    indigo: "from-indigo-500/10 to-transparent border-indigo-500/20 text-indigo-400",
    emerald: "from-emerald-500/10 to-transparent border-emerald-500/20 text-emerald-400",
    purple: "from-purple-500/10 to-transparent border-purple-500/20 text-purple-400",
  };

  return (
    <div className="glass-panel p-6 rounded-3xl hover-lift group relative overflow-hidden">
      <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colors[color].split(' ')[0]} blur-[50px] rounded-full opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none`} />
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className={`p-3 rounded-2xl bg-black/20 border ${colors[color]} group-hover:scale-110 transition-transform`}>
            {icon}
          </div>
        </div>
        <div>
          <div className="text-4xl font-bold font-mono tracking-tight text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">{value}</div>
          <div className="text-sm font-medium text-gray-400 uppercase tracking-wider">{title}</div>
        </div>
      </div>
    </div>
  );
}
