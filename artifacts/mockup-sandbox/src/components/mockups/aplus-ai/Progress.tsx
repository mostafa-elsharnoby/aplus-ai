import { TrendingUp, Award, Clock, BookOpen, Flame, Zap, Star, ChevronRight, AlertCircle } from "lucide-react";
import { Sidebar } from "./_shared/Sidebar";
import { Mascot } from "./_shared/Mascot";

const subjects = [
  { name: "English", icon: "📖", mastery: 91, color: "#7A5FFF", sessions: 30, trend: "+8%" },
  { name: "Mathematics", icon: "📐", mastery: 78, color: "#2E7BFF", sessions: 24, trend: "+12%" },
  { name: "Science", icon: "🔬", mastery: 65, color: "#22C55E", sessions: 18, trend: "+5%" },
  { name: "History", icon: "🏛️", mastery: 54, color: "#FFD84D", sessions: 15, trend: "-2%" },
];

const weakAreas = [
  { topic: "Quadratic Equations", subject: "Math", score: 45, priority: "High" },
  { topic: "Fractions Division", subject: "Math", score: 52, priority: "High" },
  { topic: "Cell Mitosis", subject: "Science", score: 58, priority: "Medium" },
  { topic: "Roman History", subject: "History", score: 61, priority: "Medium" },
];

const monthlyData = [
  { month: "Oct", math: 60, science: 50, english: 75 },
  { month: "Nov", math: 65, science: 55, english: 80 },
  { month: "Dec", math: 70, science: 60, english: 85 },
  { month: "Jan", math: 72, science: 62, english: 88 },
  { month: "Feb", math: 75, science: 64, english: 90 },
  { month: "Mar", math: 78, science: 65, english: 91 },
];

const achievements = [
  { icon: "🔥", title: "12-Day Streak", desc: "Keep it up!", color: "#FF6B35", earned: true },
  { icon: "⭐", title: "Star Learner", desc: "A+ on 5 quizzes", color: "#FFD84D", earned: true },
  { icon: "🧠", title: "Deep Thinker", desc: "Solved 50+ problems", color: "#7A5FFF", earned: true },
  { icon: "🏆", title: "Math Pro", desc: "Score 90%+ in math", color: "#22C55E", earned: false },
];

const w = 60;

export function Progress() {
  return (
    <div className="flex min-h-screen" style={{ background: "#F5F7FB", fontFamily: "'Inter', sans-serif" }}>
      <Sidebar active="progress" />

      <main className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-slate-100 px-8 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold" style={{ color: "#0F172A" }}>My Learning Progress</h1>
              <p className="text-sm mt-0.5" style={{ color: "#64748B" }}>Track your growth and see AI-powered insights</p>
            </div>
            <div className="flex gap-2">
              {["This Week", "This Month", "All Time"].map((t, i) => (
                <button key={t} className="px-4 py-2 rounded-xl text-sm font-medium" style={{ background: i === 1 ? "linear-gradient(135deg, #2E7BFF, #7A5FFF)" : "#F5F7FB", color: i === 1 ? "white" : "#64748B" }}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="px-8 py-6 space-y-6">
          {/* Quick stats */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Study Hours", value: "48.5h", icon: Clock, color: "#2E7BFF", bg: "#EEF4FF", delta: "+4h this week" },
              { label: "Quiz Accuracy", value: "87%", icon: Award, color: "#22C55E", bg: "#F0FDF4", delta: "+5% vs last month" },
              { label: "Streak Days", value: "12", icon: Flame, color: "#FF6B35", bg: "#FFF4EF", delta: "Personal best!" },
              { label: "Topics Mastered", value: "23", icon: Star, color: "#FFD84D", bg: "#FFFBEB", delta: "+3 this week" },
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
            {/* Skill improvement chart */}
            <div className="col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-base font-bold" style={{ color: "#0F172A" }}>Skill Improvement Over Time</h2>
                  <p className="text-xs mt-0.5" style={{ color: "#64748B" }}>Last 6 months</p>
                </div>
                <div className="flex gap-4">
                  {[{ label: "Math", color: "#2E7BFF" }, { label: "Science", color: "#22C55E" }, { label: "English", color: "#7A5FFF" }].map(l => (
                    <div key={l.label} className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full" style={{ background: l.color }} />
                      <span className="text-xs" style={{ color: "#64748B" }}>{l.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Simple line chart using SVG */}
              <div className="relative" style={{ height: 160 }}>
                <svg viewBox="0 0 600 160" className="w-full h-full" preserveAspectRatio="none">
                  {/* Grid lines */}
                  {[0, 40, 80, 120, 160].map(y => (
                    <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#F1F5F9" strokeWidth="1" />
                  ))}

                  {/* Y-axis labels */}
                  {[100, 75, 50, 25, 0].map((val, i) => (
                    <text key={val} x="-5" y={i * 40 + 5} textAnchor="end" fontSize="10" fill="#94A3B8">{val}%</text>
                  ))}

                  {/* Area fill for math */}
                  <defs>
                    <linearGradient id="mathGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2E7BFF" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="#2E7BFF" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Math line */}
                  {(() => {
                    const pts = monthlyData.map((d, i) => `${i * w + 30},${160 - d.math * 1.6}`).join(" L ");
                    return <polyline points={pts} fill="none" stroke="#2E7BFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />;
                  })()}

                  {/* Science line */}
                  {(() => {
                    const pts = monthlyData.map((d, i) => `${i * w + 30},${160 - d.science * 1.6}`).join(" L ");
                    return <polyline points={pts} fill="none" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="5,3" />;
                  })()}

                  {/* English line */}
                  {(() => {
                    const pts = monthlyData.map((d, i) => `${i * w + 30},${160 - d.english * 1.6}`).join(" L ");
                    return <polyline points={pts} fill="none" stroke="#7A5FFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />;
                  })()}

                  {/* Dots for last data point */}
                  {[{ color: "#2E7BFF", val: 78 }, { color: "#22C55E", val: 65 }, { color: "#7A5FFF", val: 91 }].map((d, i) => (
                    <circle key={i} cx={5 * w + 30} cy={160 - d.val * 1.6} r="5" fill={d.color} />
                  ))}
                </svg>

                {/* Month labels */}
                <div className="flex mt-2" style={{ paddingLeft: 30 }}>
                  {monthlyData.map((d, i) => (
                    <div key={d.month} className="flex-1 text-center">
                      <span className="text-xs" style={{ color: "#64748B" }}>{d.month}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Subject Mastery */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-base font-bold mb-4" style={{ color: "#0F172A" }}>Topic Mastery</h2>
              <div className="space-y-4">
                {subjects.map((subj) => (
                  <div key={subj.name}>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-lg">{subj.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold" style={{ color: "#0F172A" }}>{subj.name}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium" style={{ color: subj.trend.startsWith("+") ? "#22C55E" : "#EF4444" }}>{subj.trend}</span>
                            <span className="text-sm font-bold" style={{ color: subj.color }}>{subj.mastery}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="h-3 rounded-full" style={{ background: "#F1F5F9" }}>
                      <div className="h-3 rounded-full" style={{ width: `${subj.mastery}%`, background: subj.color }} />
                    </div>
                    <p className="text-xs mt-1" style={{ color: "#64748B" }}>{subj.sessions} sessions completed</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Weak Areas */}
            <div className="col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold" style={{ color: "#0F172A" }}>Areas to Improve</h2>
                <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: "#FEF2F2", color: "#DC2626" }}>Needs Attention</span>
              </div>

              {/* AI Recommendation */}
              <div className="flex items-start gap-4 p-4 rounded-2xl mb-4" style={{ background: "linear-gradient(135deg, #EEF4FF, #F0EBFF)" }}>
                <Mascot size="sm" />
                <div>
                  <p className="text-xs font-semibold mb-1" style={{ color: "#2E7BFF" }}>🤖 AI Recommendation</p>
                  <p className="text-sm" style={{ color: "#0F172A" }}>
                    "Ahmed, I suggest reviewing <strong>Quadratic Equations from Grade 8 Chapter 5</strong>. 
                    You're close to mastery! Just 2-3 more focused sessions should do it."
                  </p>
                  <button className="mt-2 text-xs font-semibold" style={{ color: "#2E7BFF" }}>Start Review Session →</button>
                </div>
              </div>

              <div className="space-y-3">
                {weakAreas.map((area) => (
                  <div key={area.topic} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: area.priority === "High" ? "#EF4444" : "#F59E0B" }} />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-semibold" style={{ color: "#0F172A" }}>{area.topic}</p>
                        <span className="text-xs px-2 py-0.5 rounded-lg font-medium" style={{ background: area.priority === "High" ? "#FEF2F2" : "#FFFBEB", color: area.priority === "High" ? "#DC2626" : "#D97706" }}>
                          {area.priority} Priority
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs" style={{ color: "#64748B" }}>{area.subject}</span>
                        <div className="flex-1 h-1.5 rounded-full" style={{ background: "#E2E8F0" }}>
                          <div className="h-1.5 rounded-full" style={{ width: `${area.score}%`, background: area.priority === "High" ? "#EF4444" : "#F59E0B" }} />
                        </div>
                        <span className="text-xs font-bold" style={{ color: area.priority === "High" ? "#EF4444" : "#F59E0B" }}>{area.score}%</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: "#64748B" }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold" style={{ color: "#0F172A" }}>Achievements</h2>
                <span className="text-xs" style={{ color: "#64748B" }}>3/4 earned</span>
              </div>
              <div className="space-y-3">
                {achievements.map((badge) => (
                  <div key={badge.title} className={`flex items-center gap-3 p-3 rounded-2xl ${badge.earned ? "border" : "opacity-50"}`} style={{ borderColor: badge.earned ? "#F1F5F9" : "transparent", background: badge.earned ? "white" : "#F5F7FB" }}>
                    <div className="text-2xl w-12 h-12 flex items-center justify-center rounded-2xl" style={{ background: badge.earned ? "#FFFBEB" : "#F5F7FB" }}>
                      {badge.icon}
                    </div>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: badge.earned ? "#0F172A" : "#94A3B8" }}>{badge.title}</p>
                      <p className="text-xs" style={{ color: "#64748B" }}>{badge.desc}</p>
                    </div>
                    {badge.earned && <div className="ml-auto w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "#F0FDF4" }}>
                      <span style={{ color: "#22C55E", fontSize: 10 }}>✓</span>
                    </div>}
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 rounded-2xl text-center" style={{ background: "linear-gradient(135deg, #EEF4FF, #F0EBFF)" }}>
                <Zap className="w-5 h-5 mx-auto mb-1" style={{ color: "#2E7BFF" }} />
                <p className="text-xs font-semibold" style={{ color: "#2E7BFF" }}>Total: 2,840 XP</p>
                <p className="text-xs" style={{ color: "#64748B" }}>Level 14 • Expert Learner</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
