import { User, Bell, BookOpen, Link2, Shield, ChevronRight, Globe, Moon, Sun } from "lucide-react";
import { Sidebar } from "./_shared/Sidebar";

export function ParentDashboard() {
  return (
    <div className="flex min-h-screen" style={{ background: "#F8F7FC", fontFamily: "'Inter', sans-serif" }}>
      <Sidebar active="profile" />

      <main className="flex-1 overflow-auto">
        <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-slate-100 sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#0F172A" }}>Profile</h1>
            <p className="text-sm mt-0.5" style={{ color: "#64748B" }}>Manage your account and preferences</p>
          </div>
        </div>

        <div className="px-8 py-6 max-w-4xl">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-6">
            <div className="flex items-center gap-5 mb-6">
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold text-white" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                AH
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold" style={{ color: "#0F172A" }}>Ahmed Hassan</h2>
                <p className="text-sm" style={{ color: "#64748B" }}>Student Account • Member since Sep 2024</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: "#F5F3FF", color: "#7C3AED" }}>Grade 8</span>
                  <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: "#F0FDF4", color: "#22C55E" }}>Level 14</span>
                  <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: "#FFFBEB", color: "#D97706" }}>2,840 XP</span>
                </div>
              </div>
              <button className="px-4 py-2 rounded-xl text-sm font-semibold" style={{ background: "#F5F3FF", color: "#7C3AED" }}>
                Edit Photo
              </button>
            </div>

            <h3 className="text-sm font-bold mb-4" style={{ color: "#0F172A" }}>Student Information</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Full Name", value: "Ahmed Hassan" },
                { label: "Email", value: "ahmed.h@school.edu" },
                { label: "Grade", value: "Grade 8" },
                { label: "School System", value: "International Curriculum" },
                { label: "Date of Birth", value: "March 15, 2012" },
                { label: "Language", value: "English / Arabic" },
              ].map((field) => (
                <div key={field.label} className="p-3 rounded-xl" style={{ background: "#F8FAFC" }}>
                  <p className="text-xs font-medium mb-1" style={{ color: "#94A3B8" }}>{field.label}</p>
                  <p className="text-sm font-semibold" style={{ color: "#0F172A" }}>{field.value}</p>
                </div>
              ))}
            </div>
            <button className="mt-4 px-5 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
              <User className="w-4 h-4 inline mr-1" /> Edit Profile
            </button>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-6">
            <h3 className="text-sm font-bold mb-4" style={{ color: "#0F172A" }}>Learning Preferences</h3>
            <div className="space-y-4">
              {[
                { label: "Preferred Learning Style", value: "Visual + Interactive", icon: "🎨" },
                { label: "Difficulty Level", value: "Adaptive (currently Medium)", icon: "📊" },
                { label: "Study Reminders", value: "Daily at 4:00 PM", icon: "⏰" },
                { label: "AI Voice", value: "Friendly Teacher", icon: "🗣️" },
              ].map((pref) => (
                <div key={pref.label} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:bg-slate-50 cursor-pointer">
                  <span className="text-xl">{pref.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold" style={{ color: "#0F172A" }}>{pref.label}</p>
                    <p className="text-xs" style={{ color: "#64748B" }}>{pref.value}</p>
                  </div>
                  <ChevronRight className="w-4 h-4" style={{ color: "#94A3B8" }} />
                </div>
              ))}
            </div>

            <div className="mt-4 p-4 rounded-xl" style={{ background: "#F8FAFC" }}>
              <h4 className="text-xs font-bold mb-3" style={{ color: "#64748B" }}>ENROLLED SUBJECTS</h4>
              <div className="flex flex-wrap gap-2">
                {[
                  { name: "Math", icon: "📐", active: true },
                  { name: "Science", icon: "🔬", active: true },
                  { name: "English", icon: "📖", active: true },
                  { name: "Arabic", icon: "🕌", active: true },
                  { name: "History", icon: "🏛️", active: true },
                  { name: "Geography", icon: "🌍", active: false },
                  { name: "Art", icon: "🎨", active: false },
                ].map((s) => (
                  <div key={s.name} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm"
                    style={{ background: s.active ? "#F5F3FF" : "#F1F5F9", color: s.active ? "#7C3AED" : "#94A3B8", border: s.active ? "1px solid #DDD6FE" : "1px solid #E2E8F0" }}>
                    <span>{s.icon}</span>
                    <span className="font-medium">{s.name}</span>
                  </div>
                ))}
              </div>
              <button className="mt-3 text-xs font-semibold" style={{ color: "#7C3AED" }}>
                <BookOpen className="w-3.5 h-3.5 inline mr-1" /> Update Subjects
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border-2 mb-6" style={{ borderColor: "#DDD6FE" }}>
            <div className="flex items-center gap-2 mb-4">
              <Link2 className="w-5 h-5" style={{ color: "#7C3AED" }} />
              <h3 className="text-sm font-bold" style={{ color: "#0F172A" }}>Parent Connection</h3>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl" style={{ background: "#F5F3FF" }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold text-white" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                MH
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold" style={{ color: "#0F172A" }}>Mohammed Hassan</p>
                <p className="text-xs" style={{ color: "#64748B" }}>Parent Account • Connected since Sep 2024</p>
                <div className="flex items-center gap-1 mt-1">
                  <Shield className="w-3 h-3" style={{ color: "#22C55E" }} />
                  <span className="text-xs font-medium" style={{ color: "#22C55E" }}>Verified & Active</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 rounded-xl text-sm font-medium" style={{ background: "#F5F3FF", color: "#7C3AED", border: "1px solid #DDD6FE" }}>
                  Manage
                </button>
                <button className="px-4 py-2 rounded-xl text-sm font-medium" style={{ background: "#FEF2F2", color: "#EF4444" }}>
                  Unlink
                </button>
              </div>
            </div>

            <p className="text-xs mt-3" style={{ color: "#64748B" }}>
              Your parent can view your study progress, quiz scores, and learning recommendations.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="w-5 h-5" style={{ color: "#7C3AED" }} />
              <h3 className="text-sm font-bold" style={{ color: "#0F172A" }}>Notifications</h3>
            </div>
            <div className="space-y-3">
              {[
                { label: "Study Reminders", desc: "Daily reminder to study", on: true },
                { label: "Quiz Results", desc: "Notify when quiz is graded", on: true },
                { label: "Community Replies", desc: "When someone answers your question", on: true },
                { label: "AI Recommendations", desc: "Suggested lessons from AI tutor", on: true },
                { label: "Leaderboard Updates", desc: "Ranking changes", on: false },
                { label: "Parent Updates", desc: "When parent views progress", on: false },
              ].map((notif) => (
                <div key={notif.label} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50">
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#0F172A" }}>{notif.label}</p>
                    <p className="text-xs" style={{ color: "#94A3B8" }}>{notif.desc}</p>
                  </div>
                  <div className="w-11 h-6 rounded-full flex items-center cursor-pointer px-0.5"
                    style={{ background: notif.on ? "#7C3AED" : "#E2E8F0", justifyContent: notif.on ? "flex-end" : "flex-start" }}>
                    <div className="w-5 h-5 rounded-full bg-white shadow-sm" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-5 border-t border-slate-100">
              <div className="flex items-center justify-between p-3 rounded-xl" style={{ background: "#F8FAFC" }}>
                <div className="flex items-center gap-3">
                  <Globe className="w-4 h-4" style={{ color: "#64748B" }} />
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#0F172A" }}>App Language</p>
                    <p className="text-xs" style={{ color: "#94A3B8" }}>English</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4" style={{ color: "#94A3B8" }} />
              </div>
              <div className="flex items-center justify-between p-3 rounded-xl mt-2" style={{ background: "#F8FAFC" }}>
                <div className="flex items-center gap-3">
                  <Sun className="w-4 h-4" style={{ color: "#F59E0B" }} />
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#0F172A" }}>Theme</p>
                    <p className="text-xs" style={{ color: "#94A3B8" }}>Light Mode</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 px-2 py-1 rounded-lg" style={{ background: "#E2E8F0" }}>
                  <Sun className="w-3 h-3" style={{ color: "#F59E0B" }} />
                  <span className="text-xs font-medium" style={{ color: "#64748B" }}>/</span>
                  <Moon className="w-3 h-3" style={{ color: "#94A3B8" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
