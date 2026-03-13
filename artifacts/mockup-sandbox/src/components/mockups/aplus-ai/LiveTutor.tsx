import { Mic, HelpCircle, PauseCircle, Lightbulb, X, ChevronRight, Volume2, RotateCcw } from "lucide-react";
import { Sidebar } from "./_shared/Sidebar";
import { Mascot } from "./_shared/Mascot";

const steps = [
  { num: 1, text: "Identify the quadratic equation: ax² + bx + c = 0", done: true },
  { num: 2, text: "Extract values: a = 1, b = -5, c = 6", done: true },
  { num: 3, text: "Apply quadratic formula: x = (-b ± √(b²-4ac)) / 2a", done: false, active: true },
  { num: 4, text: "Calculate discriminant: b² - 4ac = 25 - 24 = 1", done: false },
  { num: 5, text: "Final answer: x = 3 or x = 2", done: false },
];

export function LiveTutor() {
  return (
    <div className="flex min-h-screen" style={{ background: "#F5F7FB", fontFamily: "'Inter', sans-serif" }}>
      <Sidebar active="study" />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-semibold" style={{ color: "#0F172A" }}>Live Tutoring Session</span>
            <span className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: "#EEF4FF", color: "#2E7BFF" }}>Math • Quadratic Equations</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-sm font-mono px-3 py-1.5 rounded-xl" style={{ background: "#F5F7FB", color: "#64748B" }}>23:45</div>
            <button className="px-4 py-2 rounded-xl text-sm font-medium" style={{ background: "#FFF4EF", color: "#FF6B35" }}>End Session</button>
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Left - Camera feed */}
          <div className="w-72 border-r border-slate-100 bg-white flex flex-col">
            <div className="p-4 border-b border-slate-100">
              <p className="text-sm font-semibold" style={{ color: "#0F172A" }}>Your Homework</p>
              <p className="text-xs mt-0.5" style={{ color: "#64748B" }}>Camera is active</p>
            </div>
            <div className="flex-1 m-3 rounded-2xl overflow-hidden relative" style={{ background: "#0F172A", minHeight: 220 }}>
              {/* Camera feed simulation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3" style={{ background: "rgba(46,123,255,0.2)", border: "2px solid rgba(46,123,255,0.5)" }}>
                    <div className="w-10 h-10 rounded-full" style={{ background: "rgba(46,123,255,0.3)" }} />
                  </div>
                  <p className="text-xs text-blue-300">Camera Feed Active</p>
                </div>
              </div>
              {/* Scanning overlay */}
              <div className="absolute inset-4 rounded-xl border-2 border-dashed border-blue-400 opacity-60">
                <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-blue-400 rounded-tl" />
                <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-blue-400 rounded-tr" />
                <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-blue-400 rounded-bl" />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-blue-400 rounded-br" />
              </div>
              {/* Detected question label */}
              <div className="absolute bottom-2 left-2 right-2">
                <div className="px-3 py-1.5 rounded-lg text-xs font-medium text-white" style={{ background: "rgba(46,123,255,0.8)" }}>
                  📝 Question detected: x² - 5x + 6 = 0
                </div>
              </div>
              {/* Recording indicator */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full" style={{ background: "rgba(239,68,68,0.9)" }}>
                <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span className="text-xs text-white font-medium">REC</span>
              </div>
            </div>

            {/* Live transcription */}
            <div className="p-4 border-t border-slate-100">
              <p className="text-xs font-semibold mb-2" style={{ color: "#64748B" }}>LIVE TRANSCRIPT</p>
              <div className="space-y-2">
                {[
                  { speaker: "AI", text: "Let me show you how to solve this step by step..." },
                  { speaker: "You", text: "What do I substitute for 'b'?" },
                  { speaker: "AI", text: "Great question! b equals -5 here..." },
                ].map((msg, i) => (
                  <div key={i} className={`flex gap-2 ${msg.speaker === "You" ? "flex-row-reverse" : ""}`}>
                    <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                      style={{ background: msg.speaker === "AI" ? "linear-gradient(135deg, #2E7BFF, #7A5FFF)" : "#EEF4FF", color: msg.speaker === "AI" ? "white" : "#2E7BFF" }}>
                      {msg.speaker === "AI" ? "★" : "A"}
                    </div>
                    <div className="px-3 py-2 rounded-xl text-xs max-w-[80%]"
                      style={{ background: msg.speaker === "AI" ? "#F5F7FB" : "#EEF4FF", color: "#0F172A" }}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {/* Typing indicator */}
                <div className="flex gap-2">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: "linear-gradient(135deg, #2E7BFF, #7A5FFF)", color: "white" }}>★</div>
                  <div className="px-3 py-2 rounded-xl" style={{ background: "#F5F7FB" }}>
                    <div className="flex gap-1 items-center h-3">
                      {[0, 1, 2].map(i => (
                        <div key={i} className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: "#2E7BFF", animationDelay: `${i * 0.15}s` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center - AI Mascot + Explanation */}
          <div className="flex-1 flex flex-col items-center justify-center p-8 gap-6">
            {/* AI thinking animation ring */}
            <div className="relative">
              <div className="absolute inset-0 rounded-full border-4 border-dashed border-blue-200 animate-spin" style={{ animationDuration: "8s" }} />
              <div className="p-4">
                <Mascot size="xl" speaking={true} />
              </div>
            </div>

            {/* AI status */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: "#EEF4FF" }}>
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <div key={i} className="w-2 h-4 rounded-full animate-bounce" style={{ background: "linear-gradient(180deg, #2E7BFF, #7A5FFF)", animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
              <span className="text-sm font-medium" style={{ color: "#2E7BFF" }}>A+ AI is explaining...</span>
            </div>

            {/* Current explanation bubble */}
            <div className="max-w-lg w-full p-5 rounded-3xl shadow-lg border" style={{ background: "white", borderColor: "#EEF4FF" }}>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0" style={{ background: "linear-gradient(135deg, #2E7BFF, #7A5FFF)", color: "white" }}>★</div>
                <div>
                  <p className="text-sm font-medium" style={{ color: "#0F172A" }}>Now applying the quadratic formula:</p>
                </div>
              </div>
              <div className="rounded-xl p-4 text-center" style={{ background: "#F5F7FB" }}>
                <p className="text-lg font-mono font-bold" style={{ color: "#2E7BFF" }}>x = (-(-5) ± √((-5)²-4·1·6)) / 2·1</p>
                <p className="text-sm mt-2 font-mono" style={{ color: "#64748B" }}>x = (5 ± √(25 - 24)) / 2</p>
                <p className="text-sm font-mono" style={{ color: "#64748B" }}>x = (5 ± √1) / 2</p>
              </div>
              <div className="mt-3 flex gap-2">
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium" style={{ background: "#EEF4FF", color: "#2E7BFF" }}>
                  <RotateCcw className="w-3 h-3" /> Repeat
                </button>
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium" style={{ background: "#F0FDF4", color: "#22C55E" }}>
                  <Lightbulb className="w-3 h-3" /> Simplify
                </button>
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium" style={{ background: "#F5F3FF", color: "#7A5FFF" }}>
                  <ChevronRight className="w-3 h-3" /> Next Step
                </button>
              </div>
            </div>

            {/* Steps Progress */}
            <div className="max-w-lg w-full">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-semibold" style={{ color: "#0F172A" }}>Solution Steps</span>
                <span className="text-xs" style={{ color: "#64748B" }}>Step 3 of 5</span>
              </div>
              <div className="flex gap-2">
                {steps.map((step) => (
                  <div
                    key={step.num}
                    className="flex-1 h-2 rounded-full"
                    style={{
                      background: step.done ? "#2E7BFF" : step.active ? "linear-gradient(90deg, #2E7BFF, #7A5FFF)" : "#E2E8F0"
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right - Visual Explanation Panel */}
          <div className="w-80 border-l border-slate-100 bg-white flex flex-col">
            <div className="p-4 border-b border-slate-100">
              <p className="text-sm font-semibold" style={{ color: "#0F172A" }}>Visual Explanation</p>
              <p className="text-xs mt-0.5" style={{ color: "#64748B" }}>Interactive diagrams & steps</p>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {/* Formula card */}
              <div className="rounded-2xl p-4" style={{ background: "linear-gradient(135deg, #EEF4FF, #F0EBFF)" }}>
                <p className="text-xs font-semibold mb-2" style={{ color: "#64748B" }}>QUADRATIC FORMULA</p>
                <p className="text-sm font-mono font-bold text-center py-2" style={{ color: "#2E7BFF" }}>x = -b ± √(b²-4ac) / 2a</p>
              </div>

              {/* Values */}
              <div className="rounded-2xl p-4 bg-white border border-slate-100 shadow-sm">
                <p className="text-xs font-semibold mb-3" style={{ color: "#64748B" }}>IDENTIFIED VALUES</p>
                <div className="grid grid-cols-3 gap-2">
                  {[{ var: "a", val: "1" }, { var: "b", val: "-5" }, { var: "c", val: "6" }].map(v => (
                    <div key={v.var} className="text-center p-2 rounded-xl" style={{ background: "#F5F7FB" }}>
                      <p className="text-xs" style={{ color: "#64748B" }}>{v.var} =</p>
                      <p className="text-lg font-bold" style={{ color: "#2E7BFF" }}>{v.val}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Parabola visualization */}
              <div className="rounded-2xl p-4 border border-slate-100 shadow-sm">
                <p className="text-xs font-semibold mb-3" style={{ color: "#64748B" }}>PARABOLA GRAPH</p>
                <svg viewBox="0 0 200 150" className="w-full">
                  <defs>
                    <linearGradient id="paraGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2E7BFF" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#2E7BFF" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>
                  {/* Grid */}
                  {[30, 60, 90, 120].map(y => <line key={y} x1="10" y1={y} x2="190" y2={y} stroke="#E2E8F0" strokeWidth="0.5" />)}
                  {[50, 100, 150].map(x => <line key={x} x1={x} y1="10" x2={x} y2="140" stroke="#E2E8F0" strokeWidth="0.5" />)}
                  {/* Axes */}
                  <line x1="10" y1="100" x2="190" y2="100" stroke="#CBD5E1" strokeWidth="1.5" />
                  <line x1="100" y1="10" x2="100" y2="140" stroke="#CBD5E1" strokeWidth="1.5" />
                  {/* Parabola y = (x-2)(x-3) -> roots at 2,3 min at 2.5 */}
                  <path d="M 20,15 Q 100,135 180,15" stroke="#2E7BFF" strokeWidth="2.5" fill="url(#paraGrad)" />
                  {/* Roots */}
                  <circle cx="80" cy="100" r="4" fill="#22C55E" />
                  <circle cx="120" cy="100" r="4" fill="#22C55E" />
                  <text x="75" y="115" fontSize="8" fill="#22C55E" fontWeight="bold">x=2</text>
                  <text x="115" y="115" fontSize="8" fill="#22C55E" fontWeight="bold">x=3</text>
                  {/* Vertex */}
                  <circle cx="100" cy="122" r="3" fill="#FFD84D" />
                </svg>
                <p className="text-xs text-center mt-1" style={{ color: "#64748B" }}>Roots at x=2 and x=3</p>
              </div>

              {/* Step by step */}
              <div className="space-y-2">
                <p className="text-xs font-semibold" style={{ color: "#64748B" }}>SOLUTION STEPS</p>
                {steps.map((step) => (
                  <div key={step.num} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: step.active ? "#EEF4FF" : step.done ? "#F0FDF4" : "#F5F7FB" }}>
                    <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                      style={{ background: step.done ? "#22C55E" : step.active ? "#2E7BFF" : "#E2E8F0", color: step.done || step.active ? "white" : "#64748B" }}>
                      {step.done ? "✓" : step.num}
                    </div>
                    <p className="text-xs" style={{ color: step.active ? "#0F172A" : step.done ? "#64748B" : "#94A3B8" }}>{step.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom interaction bar */}
        <div className="bg-white border-t border-slate-100 px-6 py-4">
          <div className="flex items-center justify-between max-w-4xl mx-auto gap-4">
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold text-sm border-2" style={{ borderColor: "#E2E8F0", color: "#64748B" }}>
                <PauseCircle className="w-5 h-5" /> Pause
              </button>
              <button className="flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold text-sm border-2" style={{ borderColor: "#E2E8F0", color: "#64748B" }}>
                <Lightbulb className="w-5 h-5" /> Hint
              </button>
            </div>

            {/* Voice Button */}
            <div className="flex flex-col items-center gap-2">
              <button className="w-16 h-16 rounded-full shadow-lg flex items-center justify-center relative" style={{ background: "linear-gradient(135deg, #2E7BFF, #7A5FFF)" }}>
                <Mic className="w-7 h-7 text-white" />
                {/* Pulse rings */}
                <div className="absolute inset-0 rounded-full border-4 border-blue-400 opacity-40 animate-ping" />
              </button>
              <span className="text-xs font-medium" style={{ color: "#64748B" }}>Hold to speak</span>
            </div>

            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold text-sm border-2" style={{ borderColor: "#E2E8F0", color: "#64748B" }}>
                <HelpCircle className="w-5 h-5" /> Ask
              </button>
              <button className="flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold text-sm text-white" style={{ background: "linear-gradient(135deg, #2E7BFF, #7A5FFF)" }}>
                <Volume2 className="w-5 h-5" /> Explain Again
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
