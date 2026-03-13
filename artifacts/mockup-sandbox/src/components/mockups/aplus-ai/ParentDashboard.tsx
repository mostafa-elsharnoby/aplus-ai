import { TrendingUp, Clock, BookOpen, AlertCircle, ChevronRight, Bell, Star, BarChart2, Shield, Users } from "lucide-react";
import { Mascot } from "./_shared/Mascot";

const weeklyActivity = [
  { day: "Mon", mins: 45, color: "#EEF4FF" },
  { day: "Tue", mins: 60, color: "#EEF4FF" },
  { day: "Wed", mins: 30, color: "#EEF4FF" },
  { day: "Thu", mins: 80, color: "#EEF4FF" },
  { day: "Fri", mins: 55, color: "#EEF4FF" },
  { day: "Sat", mins: 90, color: "linear-gradient(180deg, #2E7BFF, #7A5FFF)" },
  { day: "Sun", mins: 40, color: "#EEF4FF" },
];
const maxMins = 90;

const subjects = [
  { name: "English", icon: "📖", score: 91, trend: +8, color: "#7A5FFF" },
  { name: "Mathematics", icon: "📐", score: 78, trend: +12, color: "#2E7BFF" },
  { name: "Science", icon: "🔬", score: 65, trend: +5, color: "#22C55E" },
  { name: "History", icon: "🏛️", score: 54, trend: -2, color: "#EF4444" },
];

const insights = [
  {
    icon: "📈",
    title: "Algebra improvement",
    body: "Ahmed improved 15% in algebra this week — his best growth in 3 months.",
    type: "positive",
  },
  {
    icon: "⚠️",
    title: "Needs help with fractions",
    body: "Ahmed struggled with fraction division. Recommend 2 extra sessions this week.",
    type: "warning",
  },
  {
    icon: "🏆",
    title: "New achievement unlocked",
    body: "Ahmed earned the 'Star Learner' badge for scoring A+ on 5 consecutive quizzes!",
    type: "positive",
  },
];

const sessions = [
  { date: "Today, 4:30 PM", subject: "Math", duration: "45 min", topics: "Quadratic Equations", score: 92 },
  { date: "Yesterday, 3:00 PM", subject: "English", duration: "30 min", topics: "Shakespeare Analysis", score: 88 },
  { date: "Mar 11, 5:00 PM", subject: "Science", duration: "60 min", topics: "Cell Biology", score: 74 },
];

export function ParentDashboard() {
  return (
    <div className="min-h-screen" style={{ background: "#F5F7FB", fontFamily: "'Inter', sans-serif" }}>
      {/* Parent Navbar */}
      <nav className="bg-white border-b border-slate-100 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #2E7BFF, #7A5FFF)" }}>
            <Star className="w-5 h-5 text-white fill-white" />
          </div>
          <span className="font-bold text-lg" style={{ color: "#0F172A" }}>A<span style={{ color: "#2E7BFF" }}>+</span> AI <span className="font-normal text-base" style={{ color: "#64748B" }}>— Parent Portal</span></span>
        </div>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium" style={{ background: "#F5F7FB", color: "#64748B" }}>
            <Users className="w-4 h-4" /> Switch Child
          </button>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: "#EEF4FF" }}>
            <Shield className="w-4 h-4" style={{ color: "#2E7BFF" }} />
            <span className="text-sm font-medium" style={{ color: "#2E7BFF" }}>Parent Account</span>
          </div>
          <button className="w-10 h-10 rounded-xl flex items-center justify-center relative bg-slate-50">
            <Bell className="w-5 h-5" style={{ color: "#64748B" }} />
            <div className="absolute top-2 right-2 w-2 h-2 rounded-full" style={{ background: "#EF4444" }} />
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-8 py-6 space-y-6">
        {/* Student header */}
        <div className="rounded-3xl overflow-hidden relative" style={{ background: "linear-gradient(135deg, #2E7BFF 0%, #7A5FFF 100%)", padding: "28px 32px" }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white" style={{ background: "rgba(255,255,255,0.2)" }}>
                AH
              </div>
              <div className="text-white">
                <h1 className="text-2xl font-bold">Ahmed Hassan</h1>
                <p className="text-blue-100 text-sm mt-0.5">Grade 8 • Age 13 • Enrolled since Sep 2024</p>
                <div className="flex items-center gap-3 mt-3">
                  <span className="text-xs px-3 py-1.5 rounded-full font-medium bg-white/20 text-white">🔥 12-day streak</span>
                  <span className="text-xs px-3 py-1.5 rounded-full font-medium bg-white/20 text-white">⭐ 2,840 XP</span>
                  <span className="text-xs px-3 py-1.5 rounded-full font-medium bg-white/20 text-white">🏆 Level 14</span>
                </div>
              </div>
            </div>
            <Mascot size="md" speaking={true} message="Ahmed is doing great!" />
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Hours This Week", value: "6.5h", icon: Clock, color: "#2E7BFF", bg: "#EEF4FF", delta: "+1.5h vs last week" },
            { label: "Avg Quiz Score", value: "87%", icon: BarChart2, color: "#22C55E", bg: "#F0FDF4", delta: "+5% improvement" },
            { label: "Sessions Completed", value: "28", icon: BookOpen, color: "#7A5FFF", bg: "#F5F3FF", delta: "This month" },
            { label: "Topics Mastered", value: "23/40", icon: Star, color: "#FFD84D", bg: "#FFFBEB", delta: "57% complete" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-50">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: stat.bg }}>
                    <Icon className="w-5 h-5" style={{ color: stat.color }} />
                  </div>
                  <TrendingUp className="w-4 h-4" style={{ color: "#22C55E" }} />
                </div>
                <p className="text-2xl font-bold" style={{ color: "#0F172A" }}>{stat.value}</p>
                <p className="text-xs mt-0.5" style={{ color: "#64748B" }}>{stat.label}</p>
                <p className="text-xs font-medium mt-1" style={{ color: stat.color }}>{stat.delta}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Weekly activity */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h2 className="text-base font-bold mb-4" style={{ color: "#0F172A" }}>Weekly Learning Activity</h2>
            <div className="flex items-end gap-3 h-32 mb-3">
              {weeklyActivity.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <p className="text-xs font-medium" style={{ color: "#64748B" }}>{d.mins}m</p>
                  <div
                    className="w-full rounded-t-lg"
                    style={{
                      height: `${(d.mins / maxMins) * 100}%`,
                      background: i === 5 ? "linear-gradient(180deg, #2E7BFF, #7A5FFF)" : "#EEF4FF",
                      minHeight: 6,
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              {weeklyActivity.map((d, i) => (
                <div key={i} className="flex-1 text-center">
                  <span className="text-xs" style={{ color: i === 5 ? "#2E7BFF" : "#64748B", fontWeight: i === 5 ? 700 : 400 }}>{d.day}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs" style={{ color: "#64748B" }}>Total this week</span>
              <span className="text-sm font-bold" style={{ color: "#2E7BFF" }}>6h 25min</span>
            </div>
          </div>

          {/* Subject Performance */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h2 className="text-base font-bold mb-4" style={{ color: "#0F172A" }}>Subject Performance</h2>
            <div className="space-y-4">
              {subjects.map((subj) => (
                <div key={subj.name}>
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="text-base">{subj.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="text-sm font-medium" style={{ color: "#0F172A" }}>{subj.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium" style={{ color: subj.trend > 0 ? "#22C55E" : "#EF4444" }}>
                            {subj.trend > 0 ? "+" : ""}{subj.trend}%
                          </span>
                          <span className="text-sm font-bold" style={{ color: subj.color }}>{subj.score}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="h-2 rounded-full" style={{ background: "#F1F5F9" }}>
                    <div className="h-2 rounded-full" style={{ width: `${subj.score}%`, background: subj.color }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: "#FEF2F2" }}>
                <AlertCircle className="w-4 h-4 flex-shrink-0" style={{ color: "#EF4444" }} />
                <p className="text-xs" style={{ color: "#DC2626" }}>
                  <strong>History needs attention</strong> — score dropped 2% this week
                </p>
              </div>
            </div>
          </div>

          {/* AI Insights */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold" style={{ color: "#0F172A" }}>AI Insights</h2>
              <span className="text-xs px-2 py-1 rounded-full font-medium" style={{ background: "#EEF4FF", color: "#2E7BFF" }}>This week</span>
            </div>
            <div className="space-y-3">
              {insights.map((insight, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl"
                  style={{ background: insight.type === "positive" ? "#F0FDF4" : "#FFFBEB", border: `1.5px solid ${insight.type === "positive" ? "#BBF7D0" : "#FDE68A"}` }}
                >
                  <div className="flex items-start gap-2">
                    <span className="text-lg flex-shrink-0">{insight.icon}</span>
                    <div>
                      <p className="text-xs font-semibold mb-1" style={{ color: insight.type === "positive" ? "#15803D" : "#D97706" }}>{insight.title}</p>
                      <p className="text-xs" style={{ color: "#64748B" }}>{insight.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Sessions */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold" style={{ color: "#0F172A" }}>Recent Study Sessions</h2>
            <button className="text-sm font-medium" style={{ color: "#2E7BFF" }}>View all sessions</button>
          </div>
          <div className="space-y-3">
            {sessions.map((session, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 cursor-pointer transition-colors">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl bg-slate-50 flex-shrink-0">
                  {session.subject === "Math" ? "📐" : session.subject === "English" ? "📖" : "🔬"}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-semibold" style={{ color: "#0F172A" }}>{session.topics}</p>
                    <span className="text-xs font-bold" style={{ color: session.score >= 85 ? "#22C55E" : session.score >= 70 ? "#F59E0B" : "#EF4444" }}>
                      {session.score}%
                    </span>
                  </div>
                  <p className="text-xs" style={{ color: "#64748B" }}>{session.subject} • {session.duration} • {session.date}</p>
                </div>
                <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: "#64748B" }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
