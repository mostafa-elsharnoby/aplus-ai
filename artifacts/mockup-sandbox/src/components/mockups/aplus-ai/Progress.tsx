import { TrendingUp, Clock, Flame, Zap, Award, AlertCircle, Star, BookOpen } from "lucide-react";
import { Sidebar } from "./_shared/Sidebar";

const subjects = [
  { name: "Math", icon: "📐", progress: 65, color: "#7C3AED" },
  { name: "Science", icon: "🔬", progress: 40, color: "#22C55E" },
  { name: "English", icon: "📖", progress: 80, color: "#3B82F6" },
  { name: "Arabic", icon: "🕌", progress: 55, color: "#F59E0B" },
  { name: "History", icon: "🏛️", progress: 30, color: "#EF4444" },
];

const weeklyData = [35, 55, 45, 70, 60, 85, 50];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const weakTopics = [
  { topic: "Fractions", subject: "Math", score: 42 },
  { topic: "Algebra", subject: "Math", score: 48 },
  { topic: "Cell Biology", subject: "Science", score: 55 },
];

const badges = [
  { icon: "🔥", label: "Hot Streak", earned: true },
  { icon: "⭐", label: "Star Learner", earned: true },
  { icon: "🧠", label: "Deep Thinker", earned: true },
  { icon: "🏆", label: "Top Student", earned: false },
];

export function Progress() {
  return (
    <div className="flex min-h-screen" style={{ background: "#F8F7FC", fontFamily: "'Inter', sans-serif" }}>
      <Sidebar active="dashboard" />

      <main className="flex-1 overflow-auto">
        <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-slate-100 sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#0F172A" }}>Dashboard</h1>
            <p className="text-sm mt-0.5" style={{ color: "#64748B" }}>Your learning analytics and AI recommendations</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: "linear-gradient(135deg, #F5F3FF, #EDE9FE)" }}>
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-bold text-orange-500">12-day streak!</span>
          </div>
        </div>

        <div className="px-8 py-6 space-y-6">
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Total XP", value: "2,840", icon: Zap, color: "#7C3AED", bg: "#F5F3FF", sub: "+120 today" },
              { label: "Study Streak", value: "12 Days", icon: Flame, color: "#FF6B35", bg: "#FFF4EF", sub: "Personal best!" },
              { label: "Hours This Week", value: "8h", icon: Clock, color: "#3B82F6", bg: "#EFF6FF", sub: "+2h vs last week" },
              { label: "Topics Mastered", value: "23", icon: Award, color: "#22C55E", bg: "#F0FDF4", sub: "+3 this week" },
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
                  <p className="text-xs font-medium mt-1" style={{ color: stat.color }}>{stat.sub}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-base font-bold mb-2" style={{ color: "#0F172A" }}>Study Progress by Subject</h2>
              <p className="text-xs mb-5" style={{ color: "#64748B" }}>Your mastery level in each subject</p>
              <div className="space-y-4">
                {subjects.map((subj) => (
                  <div key={subj.name}>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-lg">{subj.icon}</span>
                      <span className="text-sm font-semibold flex-1" style={{ color: "#0F172A" }}>{subj.name}</span>
                      <span className="text-sm font-bold" style={{ color: subj.color }}>{subj.progress}%</span>
                    </div>
                    <div className="h-3 rounded-full" style={{ background: "#F1F5F9" }}>
                      <div className="h-3 rounded-full transition-all" style={{ width: `${subj.progress}%`, background: subj.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-base font-bold mb-4" style={{ color: "#0F172A" }}>Weekly Study Time</h2>
              <div className="flex items-end gap-2 h-28 mb-3">
                {weeklyData.map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-lg"
                      style={{
                        height: `${(val / 85) * 100}%`,
                        background: i === 5 ? "linear-gradient(180deg, #7C3AED, #A855F7)" : "#F5F3FF",
                        minHeight: 6
                      }}
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-end gap-2">
                {days.map((d, i) => (
                  <div key={i} className="flex-1 text-center">
                    <span className="text-xs" style={{ color: i === 5 ? "#7C3AED" : "#64748B", fontWeight: i === 5 ? 700 : 400 }}>{d}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "#64748B" }}>Total this week</span>
                  <span className="text-sm font-bold" style={{ color: "#7C3AED" }}>8h 00min</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 space-y-4">
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-bold" style={{ color: "#0F172A" }}>Weak Topics</h2>
                  <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: "#FEF2F2", color: "#EF4444" }}>Needs Attention</span>
                </div>
                <div className="space-y-3">
                  {weakTopics.map((area) => (
                    <div key={area.topic} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100">
                      <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: "#EF4444" }} />
                      <div className="flex-1">
                        <p className="text-sm font-semibold" style={{ color: "#0F172A" }}>{area.topic}</p>
                        <p className="text-xs" style={{ color: "#64748B" }}>{area.subject}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-20 h-2 rounded-full" style={{ background: "#FEE2E2" }}>
                          <div className="h-2 rounded-full" style={{ width: `${area.score}%`, background: "#EF4444" }} />
                        </div>
                        <span className="text-xs font-bold" style={{ color: "#EF4444" }}>{area.score}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl p-6 shadow-sm border-2" style={{ background: "linear-gradient(135deg, #F5F3FF, #EDE9FE)", borderColor: "#DDD6FE" }}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                    <img src="/__mockup/images/aplus-logo.png" alt="AI" className="w-8 h-8 object-contain" />
                  </div>
                  <div>
                    <p className="text-sm font-bold mb-1" style={{ color: "#7C3AED" }}>AI Study Recommendation</p>
                    <p className="text-sm" style={{ color: "#0F172A" }}>
                      You should review <strong>Fractions Lesson 3</strong>. You're close to mastery — just 2-3 more focused sessions should do it!
                    </p>
                    <button className="mt-3 px-5 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                      <BookOpen className="w-4 h-4 inline mr-1" /> Start Review
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <h2 className="text-base font-bold mb-4" style={{ color: "#0F172A" }}>Achievements</h2>
                <div className="grid grid-cols-2 gap-3">
                  {badges.map((badge) => (
                    <div key={badge.label} className={`flex flex-col items-center gap-2 p-3 rounded-xl border ${badge.earned ? "" : "opacity-40"}`} style={{ borderColor: "#F1F5F9" }}>
                      <div className="text-2xl">{badge.icon}</div>
                      <p className="text-xs font-medium text-center" style={{ color: "#64748B" }}>{badge.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl p-4 text-center" style={{ background: "linear-gradient(135deg, #F5F3FF, #EDE9FE)" }}>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Star className="w-5 h-5" style={{ color: "#F59E0B" }} />
                  <span className="text-sm font-bold" style={{ color: "#7C3AED" }}>Level 14</span>
                </div>
                <p className="text-xs" style={{ color: "#64748B" }}>Expert Learner • 2,840 XP</p>
                <div className="h-2 rounded-full mt-3" style={{ background: "#DDD6FE" }}>
                  <div className="h-2 rounded-full" style={{ width: "68%", background: "linear-gradient(90deg, #7C3AED, #A855F7)" }} />
                </div>
                <p className="text-xs mt-1" style={{ color: "#94A3B8" }}>160 XP to Level 15</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
