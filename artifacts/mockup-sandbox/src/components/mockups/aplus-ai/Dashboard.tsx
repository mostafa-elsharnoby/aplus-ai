import { BookOpen, Play, ChevronDown, Volume2, Bookmark, Clock, CheckCircle } from "lucide-react";
import { Sidebar } from "./_shared/Sidebar";

const subjects = [
  { name: "Math", icon: "📐", progress: 65, color: "#7C3AED", bg: "#F5F3FF", lessons: 24, sections: 6 },
  { name: "Science", icon: "🔬", progress: 40, color: "#22C55E", bg: "#F0FDF4", lessons: 18, sections: 5 },
  { name: "English", icon: "📖", progress: 80, color: "#3B82F6", bg: "#EFF6FF", lessons: 30, sections: 8 },
  { name: "Arabic", icon: "🕌", progress: 55, color: "#F59E0B", bg: "#FFFBEB", lessons: 20, sections: 5 },
  { name: "History", icon: "🏛️", progress: 30, color: "#EF4444", bg: "#FEF2F2", lessons: 15, sections: 4 },
];

const mathSections = [
  { title: "Section 1: Fractions", lessons: [
    { num: 1, title: "Introduction to Fractions", duration: "12 min", done: true },
    { num: 2, title: "Adding & Subtracting Fractions", duration: "15 min", done: true },
    { num: 3, title: "Multiplying Fractions", duration: "18 min", done: false, current: true },
  ]},
  { title: "Section 2: Decimals", lessons: [
    { num: 4, title: "Decimal Place Values", duration: "10 min", done: false },
    { num: 5, title: "Converting Fractions to Decimals", duration: "14 min", done: false },
  ]},
];

export function Dashboard() {
  return (
    <div className="flex min-h-screen" style={{ background: "#F8F7FC", fontFamily: "'Inter', sans-serif" }}>
      <Sidebar active="subjects" />

      <main className="flex-1 overflow-auto">
        <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-slate-100 sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#0F172A" }}>Subjects & Lessons</h1>
            <p className="text-sm mt-0.5" style={{ color: "#64748B" }}>Choose a subject to start learning</p>
          </div>
        </div>

        <div className="flex">
          <div className="w-[380px] border-r border-slate-100 bg-white min-h-[calc(100vh-73px)]">
            <div className="p-4 space-y-2">
              {subjects.map((subj, idx) => (
                <div key={subj.name}>
                  <div
                    className={`flex items-center gap-3 p-4 rounded-2xl cursor-pointer transition-all ${idx === 0 ? "shadow-sm" : "hover:bg-slate-50"}`}
                    style={idx === 0 ? { background: subj.bg, boxShadow: `0 0 0 2px ${subj.color}40` } : {}}
                  >
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ background: subj.bg }}>
                      {subj.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-sm" style={{ color: "#0F172A" }}>{subj.name}</p>
                        <span className="text-xs font-bold" style={{ color: subj.color }}>{subj.progress}%</span>
                      </div>
                      <p className="text-xs" style={{ color: "#64748B" }}>{subj.lessons} lessons • {subj.sections} sections</p>
                      <div className="h-1.5 rounded-full mt-2" style={{ background: "#E2E8F0" }}>
                        <div className="h-1.5 rounded-full" style={{ width: `${subj.progress}%`, background: subj.color }} />
                      </div>
                    </div>
                    <button className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white flex-shrink-0" style={{ background: subj.color }}>
                      Continue
                    </button>
                  </div>

                  {idx === 0 && (
                    <div className="mt-2 ml-4 space-y-1">
                      {mathSections.map((section, si) => (
                        <div key={section.title}>
                          <div className="flex items-center gap-2 px-3 py-2 cursor-pointer">
                            <ChevronDown className="w-3.5 h-3.5" style={{ color: si === 0 ? "#7C3AED" : "#94A3B8" }} />
                            <span className="text-xs font-semibold" style={{ color: si === 0 ? "#7C3AED" : "#64748B" }}>{section.title}</span>
                          </div>
                          {si === 0 && (
                            <div className="ml-6 space-y-0.5">
                              {section.lessons.map((lesson) => (
                                <div key={lesson.num} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs cursor-pointer ${lesson.current ? "font-semibold" : ""}`}
                                  style={{ background: lesson.current ? "#F5F3FF" : "transparent", color: lesson.done ? "#22C55E" : lesson.current ? "#7C3AED" : "#64748B" }}>
                                  {lesson.done ? <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#22C55E" }} /> :
                                   lesson.current ? <Play className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#7C3AED" }} /> :
                                   <div className="w-3.5 h-3.5 rounded-full border-2 flex-shrink-0" style={{ borderColor: "#CBD5E1" }} />}
                                  <span className="flex-1">{lesson.title}</span>
                                  <span style={{ color: "#94A3B8" }}>{lesson.duration}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 p-6 space-y-5">
            <div className="rounded-3xl overflow-hidden shadow-sm" style={{ background: "#0F0A1F" }}>
              <div className="relative" style={{ aspectRatio: "16/9", maxHeight: 320 }}>
                <div className="absolute inset-0 flex items-center justify-center" style={{ background: "linear-gradient(135deg, #1a1035, #2d1b69)" }}>
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)", boxShadow: "0 0 40px rgba(124,58,237,0.4)" }}>
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                    <p className="text-white font-semibold">Lesson 3: Multiplying Fractions</p>
                    <p className="text-purple-300 text-sm mt-1">AI Avatar Teacher</p>
                  </div>
                </div>

                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "rgba(124,58,237,0.9)" }}>
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-xs text-white font-medium">LIVE LESSON</span>
                </div>

                <div className="absolute top-4 right-4 flex gap-2">
                  <button className="p-2 rounded-lg" style={{ background: "rgba(255,255,255,0.15)" }}>
                    <Volume2 className="w-4 h-4 text-white" />
                  </button>
                  <button className="p-2 rounded-lg" style={{ background: "rgba(255,255,255,0.15)" }}>
                    <Bookmark className="w-4 h-4 text-white" />
                  </button>
                </div>

                <div className="absolute bottom-0 left-0 right-0 px-4 pb-3">
                  <div className="flex items-center gap-3 text-xs text-white/70 mb-1.5">
                    <span>3:42 / 18:00</span>
                    <span>•</span>
                    <span>1.0x speed</span>
                  </div>
                  <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.2)" }}>
                    <div className="h-1.5 rounded-full" style={{ width: "20%", background: "#A855F7" }} />
                  </div>
                </div>

                <div className="absolute right-4 bottom-16 w-16 h-16 rounded-2xl overflow-hidden shadow-lg" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                  <div className="w-full h-full flex items-center justify-center">
                    <img src="/__mockup/images/aplus-logo.png" alt="AI Tutor" className="w-10 h-10 object-contain" />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold" style={{ color: "#0F172A" }}>Lesson Transcript</h3>
                  <span className="text-xs px-2 py-1 rounded-lg" style={{ background: "#F5F3FF", color: "#7C3AED" }}>Auto-generated</span>
                </div>
                <div className="space-y-3 text-sm" style={{ color: "#475569" }}>
                  <p><span className="font-semibold" style={{ color: "#7C3AED" }}>AI Tutor:</span> When we multiply fractions, we multiply the numerators together and the denominators together...</p>
                  <p><span className="font-semibold" style={{ color: "#7C3AED" }}>AI Tutor:</span> For example, 3/4 × 2/5 = (3×2)/(4×5) = 6/20, which simplifies to 3/10.</p>
                  <p className="opacity-50"><span className="font-semibold">AI Tutor:</span> Let me show you why we don't need common denominators for multiplication...</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                <h3 className="text-sm font-bold mb-3" style={{ color: "#0F172A" }}>Chapters</h3>
                <div className="space-y-2">
                  {[
                    { t: "Introduction", time: "0:00", done: true },
                    { t: "Basic Rules", time: "2:30", done: true },
                    { t: "Examples", time: "6:15", current: true },
                    { t: "Practice", time: "12:00" },
                    { t: "Summary", time: "16:00" },
                  ].map((ch) => (
                    <div key={ch.t} className="flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer text-xs"
                      style={{ background: ch.current ? "#F5F3FF" : "transparent" }}>
                      {ch.done ? <CheckCircle className="w-3.5 h-3.5" style={{ color: "#22C55E" }} /> :
                       ch.current ? <Play className="w-3.5 h-3.5" style={{ color: "#7C3AED" }} /> :
                       <Clock className="w-3.5 h-3.5" style={{ color: "#CBD5E1" }} />}
                      <span className="flex-1" style={{ color: ch.current ? "#7C3AED" : ch.done ? "#22C55E" : "#64748B" }}>{ch.t}</span>
                      <span style={{ color: "#94A3B8" }}>{ch.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm border-2" style={{ borderColor: "#DDD6FE" }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "#7C3AED" }}>
                  <span className="text-white text-xs font-bold">?</span>
                </div>
                <span className="text-sm font-bold" style={{ color: "#7C3AED" }}>Checkpoint Question</span>
                <span className="text-xs px-2 py-0.5 rounded-full ml-auto" style={{ background: "#FFFBEB", color: "#D97706" }}>+10 XP</span>
              </div>
              <p className="text-sm font-semibold mb-4" style={{ color: "#0F172A" }}>What is 3/4 × 1/4?</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "A", text: "3/16", correct: true },
                  { id: "B", text: "4/8", correct: false },
                  { id: "C", text: "3/8", correct: false },
                ].map((opt) => (
                  <div key={opt.id} className="flex items-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition-all"
                    style={{ borderColor: opt.correct ? "#22C55E" : "#E2E8F0", background: opt.correct ? "#F0FDF4" : "#FAFAFA" }}>
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                      style={{ background: opt.correct ? "#22C55E" : "#E2E8F0", color: opt.correct ? "white" : "#64748B" }}>
                      {opt.correct ? "✓" : opt.id}
                    </div>
                    <span className="text-sm font-medium" style={{ color: opt.correct ? "#15803D" : "#0F172A" }}>{opt.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-2xl" style={{ background: "linear-gradient(135deg, #F5F3FF, #EDE9FE)" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                <img src="/__mockup/images/aplus-logo.png" alt="AI" className="w-6 h-6 object-contain" />
              </div>
              <div>
                <p className="text-xs font-semibold mb-1" style={{ color: "#7C3AED" }}>AI Tutor Assistant</p>
                <p className="text-sm" style={{ color: "#0F172A" }}>Need help understanding this lesson? Ask me anything!</p>
                <button className="mt-2 px-4 py-2 rounded-xl text-xs font-semibold text-white" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                  <BookOpen className="w-3.5 h-3.5 inline mr-1" /> Ask Question
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
