import { Mic, Camera, Play, ChevronRight, Volume2, RotateCcw, Lightbulb } from "lucide-react";
import { Sidebar } from "./_shared/Sidebar";

const conversation = [
  { speaker: "student", text: "Why do we divide when multiplying fractions?" },
  { speaker: "ai", text: "Great question! Actually, we don't divide — we multiply straight across. The numerators multiply together and the denominators multiply together. Let me show you a diagram..." },
  { speaker: "ai", text: "For example: 2/3 × 4/5 = (2×4)/(3×5) = 8/15", type: "formula" },
  { speaker: "student", text: "Oh I see! But what about dividing fractions?" },
  { speaker: "ai", text: "When dividing fractions, we flip the second fraction and multiply. This is called 'multiplying by the reciprocal.' I have a lesson clip that explains this perfectly!" },
];

export function LiveTutor() {
  return (
    <div className="flex min-h-screen" style={{ background: "#F8F7FC", fontFamily: "'Inter', sans-serif" }}>
      <Sidebar active="tutor" />

      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-semibold" style={{ color: "#0F172A" }}>Live Tutor Session</span>
            <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: "#F5F3FF", color: "#7C3AED" }}>Math • Fractions</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-sm font-mono px-3 py-1.5 rounded-xl" style={{ background: "#F8FAFC", color: "#64748B" }}>12:45</div>
            <button className="px-4 py-2 rounded-xl text-sm font-medium" style={{ background: "#FEF2F2", color: "#EF4444" }}>End Session</button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 flex flex-col">
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)", boxShadow: "0 0 40px rgba(124,58,237,0.3)" }}>
                    <img src="/__mockup/images/aplus-logo.png" alt="AI Tutor" className="w-14 h-14 object-contain" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-green-500 border-3 border-white flex items-center justify-center" style={{ borderWidth: 3 }}>
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="flex gap-1">
                  {[0, 1, 2].map(i => (
                    <div key={i} className="w-2 h-5 rounded-full animate-bounce" style={{ background: "linear-gradient(180deg, #7C3AED, #A855F7)", animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
                <span className="text-sm font-medium" style={{ color: "#7C3AED" }}>AI Tutor is listening...</span>
              </div>

              <div className="max-w-2xl mx-auto space-y-4">
                {conversation.map((msg, i) => (
                  <div key={i} className={`flex gap-3 ${msg.speaker === "student" ? "flex-row-reverse" : ""}`}>
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                      style={{ background: msg.speaker === "ai" ? "linear-gradient(135deg, #7C3AED, #A855F7)" : "#F5F3FF", color: msg.speaker === "ai" ? "white" : "#7C3AED" }}>
                      {msg.speaker === "ai" ? "AI" : "AH"}
                    </div>
                    <div className={`px-4 py-3 rounded-2xl max-w-[80%] ${msg.type === "formula" ? "" : ""}`}
                      style={{
                        background: msg.speaker === "ai" ? (msg.type === "formula" ? "#F5F3FF" : "#F8FAFC") : "linear-gradient(135deg, #7C3AED, #A855F7)",
                        color: msg.speaker === "student" ? "white" : "#0F172A",
                        border: msg.type === "formula" ? "1px solid #DDD6FE" : "none"
                      }}>
                      <p className={`text-sm ${msg.type === "formula" ? "font-mono font-bold text-center" : ""}`}
                        style={msg.type === "formula" ? { color: "#7C3AED" } : {}}>
                        {msg.text}
                      </p>
                    </div>
                  </div>
                ))}

                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)", color: "white" }}>AI</div>
                  <div className="px-3 py-2 rounded-2xl" style={{ background: "#F8FAFC" }}>
                    <div className="flex gap-1 items-center h-4">
                      {[0, 1, 2].map(i => (
                        <div key={i} className="w-2 h-2 rounded-full animate-bounce" style={{ background: "#7C3AED", animationDelay: `${i * 0.15}s` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border-t border-slate-100 px-6 py-4">
              <div className="flex items-center justify-between max-w-2xl mx-auto gap-4">
                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border-2" style={{ borderColor: "#E2E8F0", color: "#64748B" }}>
                    <Camera className="w-4 h-4" /> Scan
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border-2" style={{ borderColor: "#E2E8F0", color: "#64748B" }}>
                    <Lightbulb className="w-4 h-4" /> Hint
                  </button>
                </div>
                <div className="flex flex-col items-center gap-1.5">
                  <button className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center relative" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                    <Mic className="w-6 h-6 text-white" />
                    <div className="absolute inset-0 rounded-full border-4 opacity-40 animate-ping" style={{ borderColor: "#A855F7" }} />
                  </button>
                  <span className="text-xs font-medium" style={{ color: "#64748B" }}>Hold to speak</span>
                </div>
                <div className="flex gap-2">
                  <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border-2" style={{ borderColor: "#E2E8F0", color: "#64748B" }}>
                    <RotateCcw className="w-4 h-4" /> Repeat
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                    <Volume2 className="w-4 h-4" /> Explain
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="w-80 border-l border-slate-100 bg-white flex flex-col">
            <div className="p-4 border-b border-slate-100">
              <p className="text-sm font-semibold" style={{ color: "#0F172A" }}>AI Tools & Diagrams</p>
              <p className="text-xs mt-0.5" style={{ color: "#64748B" }}>Visual aids from the tutor</p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <div className="rounded-2xl p-4" style={{ background: "linear-gradient(135deg, #F5F3FF, #EDE9FE)" }}>
                <p className="text-xs font-semibold mb-2" style={{ color: "#7C3AED" }}>DIAGRAM: Fraction Multiplication</p>
                <svg viewBox="0 0 200 120" className="w-full">
                  <rect x="10" y="10" width="80" height="40" rx="8" fill="#7C3AED" opacity="0.15" stroke="#7C3AED" strokeWidth="1.5" />
                  <text x="50" y="35" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#7C3AED">2/3</text>
                  <text x="100" y="35" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#A855F7">×</text>
                  <rect x="110" y="10" width="80" height="40" rx="8" fill="#22C55E" opacity="0.15" stroke="#22C55E" strokeWidth="1.5" />
                  <text x="150" y="35" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#22C55E">4/5</text>
                  <line x1="100" y1="55" x2="100" y2="70" stroke="#94A3B8" strokeWidth="1.5" />
                  <polygon points="95,68 105,68 100,75" fill="#94A3B8" />
                  <rect x="50" y="78" width="100" height="35" rx="8" fill="#F59E0B" opacity="0.15" stroke="#F59E0B" strokeWidth="1.5" />
                  <text x="100" y="100" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#D97706">8/15</text>
                </svg>
              </div>

              <div className="rounded-2xl p-4 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Play className="w-4 h-4" style={{ color: "#7C3AED" }} />
                  <p className="text-xs font-semibold" style={{ color: "#0F172A" }}>Suggested Lesson Clip</p>
                </div>
                <div className="rounded-xl overflow-hidden" style={{ background: "#1a1035" }}>
                  <div className="p-4 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "rgba(124,58,237,0.3)" }}>
                      <Play className="w-5 h-5 text-purple-300" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Fractions Lesson 2</p>
                      <p className="text-xs text-purple-300">Timestamp: 3:10</p>
                    </div>
                  </div>
                </div>
                <button className="w-full mt-3 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                  <Play className="w-3.5 h-3.5 inline mr-1" /> Play Clip
                </button>
              </div>

              <div className="rounded-2xl p-4 border border-slate-100">
                <p className="text-xs font-semibold mb-3" style={{ color: "#64748B" }}>LESSON SUGGESTIONS</p>
                <div className="space-y-2">
                  {[
                    { title: "Dividing Fractions", section: "Section 1, Lesson 4" },
                    { title: "Mixed Numbers", section: "Section 2, Lesson 1" },
                  ].map((l) => (
                    <div key={l.title} className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 cursor-pointer">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#F5F3FF" }}>
                        <ChevronRight className="w-4 h-4" style={{ color: "#7C3AED" }} />
                      </div>
                      <div>
                        <p className="text-xs font-semibold" style={{ color: "#0F172A" }}>{l.title}</p>
                        <p className="text-xs" style={{ color: "#94A3B8" }}>{l.section}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl p-4 border border-slate-100">
                <p className="text-xs font-semibold mb-2" style={{ color: "#64748B" }}>SESSION HISTORY</p>
                <div className="space-y-2 text-xs" style={{ color: "#64748B" }}>
                  <p>• Asked about fraction multiplication rules</p>
                  <p>• Diagram: cross multiplication visual</p>
                  <p>• Suggested Lesson 2 clip at 3:10</p>
                  <p>• Currently explaining reciprocals...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
