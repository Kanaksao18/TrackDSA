import { useEffect, useState } from "react";
import API from "../services/api";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Tooltip,
  Legend,
  Cell,
} from "recharts";

const COLORS = [
  "#38bdf8",
  "#22c55e",
  "#facc15",
  "#f97316",
  "#ef4444",
  "#a855f7",
];

export default function AnalyticsPanel() {
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    API.get("/api/dsa/analytics/topics")
      .then((res) => setAnalytics(res.data))
      .catch((err) => console.error("Analytics error:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="text-gray-400 p-6">Loading analytics...</div>;
  }

  if (!analytics) {
    return <div className="text-gray-400 p-6">No analytics data</div>;
  }

  const toChartData = (obj = {}) =>
    Object.entries(obj).map(([key, value]) => ({
      name: key,
      value: Number(value),
    }));

  const topicData = toChartData(analytics?.topic ?? {});
  const difficultyData = toChartData(analytics?.difficulty ?? {});
  const statusData = toChartData(analytics?.status ?? {});

  /* ---------------- Strength Logic ---------------- */

  let weakTopics = topicData.filter((t) => t.value < 50);
  const strongTopics = topicData.filter((t) => t.value >= 75);

  // fallback: always show something meaningful
  if (weakTopics.length === 0 && topicData.length > 0) {
    weakTopics = [...topicData]
      .sort((a, b) => a.value - b.value)
      .slice(0, 2);
  }

  return (
    <div className="space-y-6">
      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <AnalyticsCard title="Topic-wise Distribution">
          <AnalyticsChart data={topicData} />
        </AnalyticsCard>

        <AnalyticsCard title="Difficulty Split">
          <AnalyticsChart data={difficultyData} />
        </AnalyticsCard>

        <AnalyticsCard title="Status Overview">
          <AnalyticsChart data={statusData} />
        </AnalyticsCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  <NeedsAttention topics={weakTopics.slice(0, 3)} />
  <StrongTopics topics={strongTopics.slice(0, 4)} />
</div>

     
    </div>
  );
}

/* ---------------- UI COMPONENTS ---------------- */

function AnalyticsCard({ title, children }) {
  return (
    <div className="rounded-2xl bg-gradient-to-b from-[#0b1220] to-[#070d1a] border border-white/10 p-6">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      {children}
    </div>
  );
}

function AnalyticsChart({ data }) {
  if (!data || data.length === 0) {
    return <p className="text-gray-400">No data</p>;
  }

  return (
    <div className="w-full" style={{ height: 260 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={90}
            label
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

function NeedsAttention({ topics }) {
  return (
    <div className="rounded-2xl bg-[#0b1220] border border-red-500/20 p-6">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-red-400 font-semibold text-lg">
          ⚠️ Needs Attention
        </h4>
        <span className="text-xs text-red-300 bg-red-500/10 px-2 py-1 rounded-full">
          Focus Area
        </span>
      </div>

      {topics.length === 0 ? (
        <div className="text-center py-6">
          <p className="text-green-400 text-sm">
            🎉 You’re consistent across all topics
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {topics.map((t) => (
            <div
              key={t.name}
              className="p-4 rounded-xl bg-red-500/5 border border-red-500/10"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">{t.name}</span>
                <span className="text-sm text-red-300">
                  {t.value}%
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-red-500"
                  style={{ width: `${t.value}%` }}
                />
              </div>

              <p className="text-xs text-gray-400 mt-2">
                Recommended for revision
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StrongTopics({ topics }) {
  return (
    <div className="rounded-2xl bg-[#0b1220] border border-green-500/20 p-6">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-green-400 font-semibold text-lg">
          💪 Strong Topics
        </h4>
        <span className="text-xs text-green-300 bg-green-500/10 px-2 py-1 rounded-full">
          Strength
        </span>
      </div>

      {topics.length === 0 ? (
        <div className="text-center py-6">
          <p className="text-gray-400 text-sm">
            Keep practicing to build strength 🚀
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {topics.map((t) => (
            <div
              key={t.name}
              className="p-4 rounded-xl bg-green-500/5 border border-green-500/10"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">{t.name}</span>
                <span className="text-sm text-green-300">
                  {t.value}%
                </span>
              </div>

              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-green-500"
                  style={{ width: `${t.value}%` }}
                />
              </div>

              <p className="text-xs text-gray-400 mt-2">
                Strong retention
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
