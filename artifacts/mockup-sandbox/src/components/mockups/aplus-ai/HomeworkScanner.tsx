import { CheckCircle, Camera, ChevronRight, Lightbulb, BarChart3 } from "lucide-react";
import { Sidebar } from "./_shared/Sidebar";

const subjects = [
  { name: "Math", icon: "📐", active: true },
  { name: "Science", icon: "🔬", active: false },
  { name: "English", icon: "📖", active: false },
  { name: "Arabic", icon: "🕌", active: false },
  { name: "History", icon: "🏛️", active: false },
];

const topics = [
  { name: "Fractions", active: true, questions: 45 },
  { name: "Decimals", active: false, questions: 32 },
  { name: "Algebra", active: false, questions: 58 },
  { name: "Geometry", active: false, questions: 40 },
];

export function HomeworkScanner() {
  return (
    <div className="flex min-h-screen" style={{ background: "#F8F7FC", fontFamily: "'Inter', sans-serif" }}>
      <Sidebar active="questions" />

      <main className="flex-1 overflow-auto">
        <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-slate-100 sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#0F172A" }}>Question Bank</h1>
            <p className="text-sm mt-0.5" style={{ color: "#64748B" }}>Practice questions and test your knowledge</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl" style={{ background: "#F5F3FF" }}>
              <BarChart3 className="w-4 h-4" style={{ color: "#7C3AED" }} />
              <span className="text-xs font-semibold" style={{ color: "#7C3AED" }}>Adaptive Level: Medium</span>
            </div>
          </div>
        </div>

        <div className="px-8 py-6">
          <div className="flex gap-3 mb-6">
            {subjects.map((subj) => (
              <div key={subj.name} className="flex items-center gap-2 px-4 py-2.5 rounded-xl cursor-pointer transition-all"
                style={{ background: subj.active ? "linear-gradient(135deg, #7C3AED, #A855F7)" : "white", color: subj.active ? "white" : "#64748B", border: subj.active ? "none" : "1px solid #E2E8F0" }}>
                <span className="text-lg">{subj.icon}</span>
                <span className="text-sm font-medium">{subj.name}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-2 mb-6">
            {topics.map((topic) => (
              <button key={topic.name} className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={{ background: topic.active ? "#F5F3FF" : "transparent", color: topic.active ? "#7C3AED" : "#64748B", border: topic.active ? "1px solid #DDD6FE" : "1px solid transparent" }}>
                {topic.name} <span className="text-xs opacity-60">({topic.questions})</span>
              </button>
            ))}
            <button className="px-4 py-2 rounded-lg text-sm font-medium" style={{ color: "#64748B" }}>
              Entire Subject
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#F5F3FF" }}>
                  <CheckCircle className="w-4 h-4" style={{ color: "#7C3AED" }} />
                </div>
                <h3 className="text-base font-bold" style={{ color: "#0F172A" }}>Multiple Choice</h3>
              </div>
              <p className="text-xs mb-5" style={{ color: "#64748B" }}>Select the correct answer</p>

              <div className="p-4 rounded-2xl mb-4" style={{ background: "#F8FAFC" }}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "#F5F3FF", color: "#7C3AED" }}>Q1</span>
                  <span className="text-xs" style={{ color: "#94A3B8" }}>Fractions</span>
                </div>
                <p className="text-sm font-semibold mb-4" style={{ color: "#0F172A" }}>What is 6 × 7?</p>
                <div className="space-y-2">
                  {[
                    { id: "A", text: "42", correct: true },
                    { id: "B", text: "36", correct: false },
                    { id: "C", text: "48", correct: false },
                    { id: "D", text: "35", correct: false },
                  ].map((opt) => (
                    <div key={opt.id} className="flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer text-sm"
                      style={{ borderColor: opt.correct ? "#22C55E" : "#E2E8F0", background: opt.correct ? "#F0FDF4" : "white" }}>
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                        style={{ background: opt.correct ? "#22C55E" : "#F1F5F9", color: opt.correct ? "white" : "#64748B" }}>
                        {opt.correct ? "✓" : opt.id}
                      </div>
                      <span style={{ color: opt.correct ? "#15803D" : "#0F172A" }}>{opt.text}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-2 p-2 rounded-lg" style={{ background: "#F0FDF4" }}>
                  <CheckCircle className="w-4 h-4" style={{ color: "#22C55E" }} />
                  <span className="text-xs font-semibold" style={{ color: "#15803D" }}>Correct! +10 XP</span>
                </div>
              </div>
              <button className="w-full py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                Next Question <ChevronRight className="w-4 h-4 inline" />
              </button>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#EFF6FF" }}>
                  <span className="text-sm">✏️</span>
                </div>
                <h3 className="text-base font-bold" style={{ color: "#0F172A" }}>Free Text Answer</h3>
              </div>
              <p className="text-xs mb-5" style={{ color: "#64748B" }}>Write your solution</p>

              <div className="p-4 rounded-2xl mb-4" style={{ background: "#F8FAFC" }}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: "#EFF6FF", color: "#3B82F6" }}>Q2</span>
                  <span className="text-xs" style={{ color: "#94A3B8" }}>Algebra</span>
                </div>
                <p className="text-sm font-semibold mb-2" style={{ color: "#0F172A" }}>Solve the equation:</p>
                <p className="text-lg font-mono font-bold text-center py-2 mb-3" style={{ color: "#7C3AED" }}>2x + 4 = 10</p>

                <div className="border-2 rounded-xl p-3 mb-3" style={{ borderColor: "#DDD6FE" }}>
                  <p className="text-sm font-mono" style={{ color: "#0F172A" }}>x = 3</p>
                </div>

                <div className="flex items-start gap-2 p-3 rounded-xl" style={{ background: "#F0FDF4", border: "1px solid #BBF7D0" }}>
                  <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#22C55E" }} />
                  <div>
                    <p className="text-xs font-semibold" style={{ color: "#15803D" }}>AI Evaluation: Correct!</p>
                    <p className="text-xs mt-1" style={{ color: "#64748B" }}>2(3) + 4 = 6 + 4 = 10 ✓</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-2.5 rounded-xl text-sm font-medium border-2" style={{ borderColor: "#E2E8F0", color: "#64748B" }}>
                  <Lightbulb className="w-4 h-4 inline mr-1" /> Hint
                </button>
                <button className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                  Submit
                </button>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#FFF7ED" }}>
                  <Camera className="w-4 h-4" style={{ color: "#F59E0B" }} />
                </div>
                <h3 className="text-base font-bold" style={{ color: "#0F172A" }}>Camera Answer</h3>
              </div>
              <p className="text-xs mb-5" style={{ color: "#64748B" }}>Scan your written solution</p>

              <div className="rounded-2xl overflow-hidden mb-4" style={{ background: "#0F172A", aspectRatio: "4/3" }}>
                <div className="relative w-full h-full flex items-center justify-center p-4">
                  <div className="absolute inset-3 rounded-xl border-2 border-dashed opacity-60" style={{ borderColor: "#A855F7" }}>
                    <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 rounded-tl" style={{ borderColor: "#A855F7" }} />
                    <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 rounded-tr" style={{ borderColor: "#A855F7" }} />
                    <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 rounded-bl" style={{ borderColor: "#A855F7" }} />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 rounded-br" style={{ borderColor: "#A855F7" }} />
                  </div>

                  <div className="bg-white rounded-lg p-3 text-center opacity-90">
                    <p className="text-sm font-mono font-bold" style={{ color: "#0F172A" }}>x = 3</p>
                    <p className="text-xs mt-1" style={{ color: "#64748B" }}>Student's written answer</p>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 px-3 py-1.5 rounded-lg" style={{ background: "rgba(124,58,237,0.9)" }}>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-xs text-white font-medium">Answer detected</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                  <Camera className="w-4 h-4" /> Open Camera
                </button>
                <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-medium border-2" style={{ borderColor: "#E2E8F0", color: "#64748B" }}>
                  Upload Image
                </button>
              </div>

              <div className="flex items-center gap-2 p-2 rounded-lg" style={{ background: "#F5F3FF" }}>
                <Camera className="w-3.5 h-3.5" style={{ color: "#7C3AED" }} />
                <span className="text-xs" style={{ color: "#7C3AED" }}>AI validates your written work</span>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-4 gap-4">
            {[
              { label: "Questions Answered", value: "128", color: "#7C3AED", bg: "#F5F3FF" },
              { label: "Accuracy Rate", value: "87%", color: "#22C55E", bg: "#F0FDF4" },
              { label: "Current Streak", value: "5", color: "#F59E0B", bg: "#FFFBEB" },
              { label: "XP Earned Today", value: "+120", color: "#3B82F6", bg: "#EFF6FF" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-50 text-center">
                <p className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
                <p className="text-xs mt-1" style={{ color: "#64748B" }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
