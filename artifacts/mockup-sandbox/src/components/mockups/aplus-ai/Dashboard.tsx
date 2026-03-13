import { Star, Flame, Zap, BookOpen, FlaskConical, Globe, Camera, Play, TrendingUp, Award, Clock, ChevronRight, Bell } from "lucide-react";
import { Sidebar } from "./_shared/Sidebar";
import { Mascot } from "./_shared/Mascot";

const subjects = [
  { name: "Mathematics", icon: "📐", progress: 78, color: "#2E7BFF", bg: "#EEF4FF", lessons: 24 },
  { name: "Science", icon: "🔬", progress: 65, color: "#22C55E", bg: "#F0FDF4", lessons: 18 },
  { name: "English", icon: "📖", progress: 91, color: "#7A5FFF", bg: "#F5F3FF", lessons: 30 },
  { name: "History", icon: "🏛️", progress: 54, color: "#FFD84D", bg: "#FFFBEB", lessons: 15 },
];

const weeklyData = [40, 65, 55, 80, 70, 90, 75];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const maxVal = 90;

const badges = [
  { icon: "🔥", label: "Hot Streak", color: "#FF6B35" },
  { icon: "⭐", label: "Star Learner", color: "#FFD84D" },
  { icon: "🧠", label: "Deep Thinker", color: "#7A5FFF" },
  { icon: "🏆", label: "Top Student", color: "#22C55E" },
];

const recommendations = [
  { title: "Quadratic Equations", subject: "Math", duration: "20 min", level: "Grade 8", icon: "📐" },
  { title: "Cell Biology Basics", subject: "Science", duration: "15 min", level: "Grade 8", icon: "🔬" },
  { title: "Shakespeare Analysis", subject: "English", duration: "25 min", level: "Grade 8", icon: "📖" },
];

export function Dashboard() {
  return (
    <div className="flex min-h-screen" style={{ background: "#F5F7FB", fontFamily: "'Inter', sans-serif" }}>
      <Sidebar active="dashboard" />

      <main className="flex-1 overflow-auto">
        {/* Top bar */}
        <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-slate-100 sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#0F172A" }}>Good morning, Ahmed! 👋</h1>
            <p className="text-sm mt-0.5" style={{ color: "#64748B" }}>Ready to learn something amazing today?</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-xl flex items-center justify-center relative bg-slate-50 hover:bg-slate-100">
              <Bell className="w-5 h-5" style={{ color: "#64748B" }} />
              <div className="absolute top-2 right-2 w-2 h-2 rounded-full" style={{ background: "#2E7BFF" }} />
            </button>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: "linear-gradient(135deg, #EEF4FF, #F0EBFF)" }}>
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-bold text-orange-500">12-day streak!</span>
            </div>
          </div>
        </div>

        <div className="px-8 py-6 space-y-6">
          {/* Hero section */}
          <div className="rounded-3xl overflow-hidden relative" style={{ background: "linear-gradient(135deg, #2E7BFF 0%, #7A5FFF 100%)", minHeight: 200 }}>
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 80% 50%, white 0%, transparent 60%)" }} />
            <div className="flex items-center justify-between px-8 py-7">
              <div className="text-white">
                <p className="text-blue-100 text-sm font-medium mb-1">Continue where you left off</p>
                <h2 className="text-3xl font-bold mb-2">Quadratic Equations</h2>
                <p className="text-blue-100 mb-6">Chapter 5 • 45% complete • 20 min left</p>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm bg-white" style={{ color: "#2E7BFF" }}>
                    <Play className="w-4 h-4" />
                    Continue Session
                  </button>
                  <button className="flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold text-sm border-2 border-white/40 text-white hover:bg-white/10">
                    <Camera className="w-4 h-4" />
                    Scan Homework
                  </button>
                </div>
              </div>
              <div className="flex-shrink-0">
                <Mascot size="lg" speaking={true} message="Let's ace it today!" />
              </div>
            </div>
            {/* Progress bar */}
            <div className="px-8 pb-6">
              <div className="flex items-center justify-between text-xs text-blue-100 mb-2">
                <span>Session Progress</span>
                <span>45%</span>
              </div>
              <div className="h-2 rounded-full bg-white/20">
                <div className="h-2 rounded-full bg-white" style={{ width: "45%" }} />
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Total XP", value: "2,840", icon: Zap, color: "#2E7BFF", bg: "#EEF4FF", sub: "+120 today" },
              { label: "Study Streak", value: "12 Days", icon: Flame, color: "#FF6B35", bg: "#FFF4EF", sub: "Personal best!" },
              { label: "Hours Studied", value: "48.5h", icon: Clock, color: "#7A5FFF", bg: "#F5F3FF", sub: "This month" },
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
                  <p className="text-xs mt-1" style={{ color: "#64748B" }}>{stat.label}</p>
                  <p className="text-xs font-medium mt-1" style={{ color: stat.color }}>{stat.sub}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Subjects Grid */}
            <div className="col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold" style={{ color: "#0F172A" }}>My Subjects</h2>
                <button className="text-sm font-medium" style={{ color: "#2E7BFF" }}>View all</button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {subjects.map((subj) => (
                  <div key={subj.name} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-50 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: subj.bg }}>
                        {subj.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-sm" style={{ color: "#0F172A" }}>{subj.name}</p>
                        <p className="text-xs" style={{ color: "#64748B" }}>{subj.lessons} lessons</p>
                      </div>
                    </div>
                    <div className="mb-2">
                      <div className="flex justify-between text-xs mb-1.5" style={{ color: "#64748B" }}>
                        <span>Progress</span>
                        <span style={{ color: subj.color }} className="font-semibold">{subj.progress}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100">
                        <div className="h-2 rounded-full transition-all" style={{ width: `${subj.progress}%`, background: subj.color }} />
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs px-2 py-1 rounded-lg font-medium" style={{ background: subj.bg, color: subj.color }}>Continue</span>
                      <ChevronRight className="w-4 h-4" style={{ color: "#64748B" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Progress Chart */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-50">
              <h2 className="text-base font-bold mb-4" style={{ color: "#0F172A" }}>Weekly Study Time</h2>
              <div className="flex items-end gap-2 h-32 mb-3">
                {weeklyData.map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-lg transition-all"
                      style={{
                        height: `${(val / maxVal) * 100}%`,
                        background: i === 5 ? "linear-gradient(180deg, #2E7BFF, #7A5FFF)" : "#EEF4FF",
                        minHeight: 8
                      }}
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-end gap-2">
                {days.map((d, i) => (
                  <div key={i} className="flex-1 text-center">
                    <span className="text-xs" style={{ color: i === 5 ? "#2E7BFF" : "#64748B", fontWeight: i === 5 ? 700 : 400 }}>{d}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs" style={{ color: "#64748B" }}>This week total</span>
                  <span className="text-sm font-bold" style={{ color: "#2E7BFF" }}>7h 25min</span>
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" style={{ color: "#22C55E" }} />
                  <span className="text-xs" style={{ color: "#22C55E" }}>+23% vs last week</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Recommended Lessons */}
            <div className="col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-slate-50">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold" style={{ color: "#0F172A" }}>Recommended for You</h2>
                <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: "#EEF4FF", color: "#2E7BFF" }}>AI Picks</span>
              </div>
              <div className="space-y-3">
                {recommendations.map((lesson) => (
                  <div key={lesson.title} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl bg-slate-50 flex-shrink-0">
                      {lesson.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold" style={{ color: "#0F172A" }}>{lesson.title}</p>
                      <p className="text-xs" style={{ color: "#64748B" }}>{lesson.subject} • {lesson.level}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium" style={{ color: "#64748B" }}>{lesson.duration}</span>
                      <button className="px-4 py-2 rounded-xl text-xs font-semibold text-white" style={{ background: "linear-gradient(135deg, #2E7BFF, #7A5FFF)" }}>
                        Start
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Badges */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-50">
              <h2 className="text-base font-bold mb-4" style={{ color: "#0F172A" }}>Achievements</h2>
              <div className="grid grid-cols-2 gap-3">
                {badges.map((badge) => (
                  <div key={badge.label} className="flex flex-col items-center gap-2 p-3 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors">
                    <div className="text-2xl">{badge.icon}</div>
                    <p className="text-xs font-medium text-center" style={{ color: "#64748B" }}>{badge.label}</p>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2.5 rounded-xl text-sm font-medium border-2 border-dashed border-slate-200 hover:border-blue-300 transition-colors" style={{ color: "#64748B" }}>
                View all 28 badges
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
