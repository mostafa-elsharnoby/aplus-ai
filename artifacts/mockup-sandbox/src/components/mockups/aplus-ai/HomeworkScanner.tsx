import { Camera, Zap, CheckCircle, ChevronRight, RefreshCw, Mic, BookOpen, Eye } from "lucide-react";
import { Sidebar } from "./_shared/Sidebar";
import { Mascot } from "./_shared/Mascot";

const steps = [
  {
    num: 1,
    title: "Identify the Equation",
    content: "We have: x² - 5x + 6 = 0. This is a quadratic equation in standard form ax² + bx + c = 0, where a=1, b=-5, c=6.",
    highlight: "x² - 5x + 6 = 0",
    color: "#2E7BFF",
    bg: "#EEF4FF",
  },
  {
    num: 2,
    title: "Choose Solution Method",
    content: "We'll use factoring since the discriminant b²-4ac = 1 is a perfect square. We need two numbers that multiply to 6 and add to -5.",
    highlight: "Factoring Method",
    color: "#7A5FFF",
    bg: "#F5F3FF",
  },
  {
    num: 3,
    title: "Factor the Expression",
    content: "The numbers -2 and -3 work! (-2) × (-3) = 6 and (-2) + (-3) = -5. So: (x - 2)(x - 3) = 0",
    highlight: "(x - 2)(x - 3) = 0",
    color: "#22C55E",
    bg: "#F0FDF4",
  },
];

export function HomeworkScanner() {
  return (
    <div className="flex min-h-screen" style={{ background: "#F5F7FB", fontFamily: "'Inter', sans-serif" }}>
      <Sidebar active="scanner" />

      <main className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b border-slate-100 px-8 py-5">
          <h1 className="text-2xl font-bold" style={{ color: "#0F172A" }}>Homework Scanner</h1>
          <p className="text-sm mt-0.5" style={{ color: "#64748B" }}>Scan your homework and get instant AI-powered solutions</p>
        </div>

        <div className="px-8 py-6">
          <div className="grid grid-cols-5 gap-6">
            {/* Camera Section */}
            <div className="col-span-2">
              <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100">
                {/* Camera viewfinder */}
                <div className="relative" style={{ background: "#0A0F1E", aspectRatio: "4/3" }}>
                  {/* Grid overlay */}
                  <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                    backgroundSize: "30px 30px"
                  }} />

                  {/* Simulated paper */}
                  <div className="absolute inset-8 bg-white rounded-lg opacity-90 flex items-center justify-center">
                    <div className="text-center p-4">
                      <p className="text-xl font-mono font-bold" style={{ color: "#0F172A" }}>x² - 5x + 6 = 0</p>
                      <p className="text-sm mt-2" style={{ color: "#64748B" }}>Solve for x</p>
                      <div className="mt-3 h-px bg-slate-200" />
                      <p className="text-sm mt-3" style={{ color: "#64748B" }}>2. Factor the equation</p>
                      <p className="text-sm mt-1" style={{ color: "#64748B" }}>3. Find the roots</p>
                    </div>
                  </div>

                  {/* Scanner frame */}
                  <div className="absolute inset-4">
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-3 border-l-3 rounded-tl-lg" style={{ borderColor: "#2E7BFF", borderWidth: "3px 0 0 3px" }} />
                    <div className="absolute top-0 right-0 w-8 h-8 rounded-tr-lg" style={{ borderColor: "#2E7BFF", borderWidth: "3px 3px 0 0" }} />
                    <div className="absolute bottom-0 left-0 w-8 h-8 rounded-bl-lg" style={{ borderColor: "#2E7BFF", borderWidth: "0 0 3px 3px" }} />
                    <div className="absolute bottom-0 right-0 w-8 h-8 rounded-br-lg" style={{ borderColor: "#2E7BFF", borderWidth: "0 3px 3px 0" }} />

                    {/* Scanning line */}
                    <div className="absolute left-0 right-0 h-0.5 animate-bounce" style={{ background: "linear-gradient(90deg, transparent, #2E7BFF, transparent)", top: "40%", animationDuration: "2s" }} />
                  </div>

                  {/* Detection highlight */}
                  <div className="absolute" style={{ top: "30%", left: "15%", right: "15%", bottom: "55%" }}>
                    <div className="w-full h-full rounded border-2 border-yellow-400 bg-yellow-400/10 flex items-center justify-center">
                      <span className="text-xs font-bold text-yellow-300 bg-yellow-400/30 px-2 py-0.5 rounded">Question Detected</span>
                    </div>
                  </div>

                  {/* Status bar */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: "rgba(46,123,255,0.9)" }}>
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-xs text-white font-medium flex-1">Scanning complete • 1 question found</span>
                      <CheckCircle className="w-4 h-4 text-green-400" />
                    </div>
                  </div>

                  {/* Rec indicator */}
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 rounded-full" style={{ background: "rgba(46,123,255,0.8)" }}>
                    <Camera className="w-3 h-3 text-white" />
                    <span className="text-xs text-white font-medium">LIVE</span>
                  </div>
                </div>

                {/* Camera controls */}
                <div className="p-5">
                  <div className="flex gap-3 mb-4">
                    <button className="flex-1 py-3 rounded-2xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #2E7BFF, #7A5FFF)" }}>
                      <div className="flex items-center justify-center gap-2">
                        <Zap className="w-4 h-4" />
                        Scan & Solve
                      </div>
                    </button>
                    <button className="px-4 py-3 rounded-2xl border-2 border-slate-200" style={{ color: "#64748B" }}>
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-center" style={{ color: "#64748B" }}>Position your homework within the frame</p>
                </div>
              </div>

              {/* Quick tips */}
              <div className="bg-white rounded-2xl p-5 mt-4 shadow-sm border border-slate-100">
                <p className="text-sm font-semibold mb-3" style={{ color: "#0F172A" }}>📸 Scanning Tips</p>
                <div className="space-y-2">
                  {["Hold camera steady for best results", "Make sure text is clearly visible", "Good lighting improves accuracy"].map(tip => (
                    <div key={tip} className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#22C55E" }} />
                      <p className="text-xs" style={{ color: "#64748B" }}>{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Solution Area */}
            <div className="col-span-3 space-y-5">
              {/* AI Mascot + header */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <div className="flex items-center gap-5">
                  <Mascot size="md" speaking={true} message="I found your problem!" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-semibold px-2 py-1 rounded-lg" style={{ background: "#EEF4FF", color: "#2E7BFF" }}>Math • Algebra</span>
                      <span className="text-xs font-semibold px-2 py-1 rounded-lg" style={{ background: "#F0FDF4", color: "#22C55E" }}>Grade 8</span>
                    </div>
                    <h2 className="text-xl font-bold" style={{ color: "#0F172A" }}>Solve: x² - 5x + 6 = 0</h2>
                    <p className="text-sm mt-1" style={{ color: "#64748B" }}>Quadratic equation — I'll walk you through 3 clear steps!</p>
                    <div className="flex gap-2 mt-4">
                      <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white" style={{ background: "linear-gradient(135deg, #2E7BFF, #7A5FFF)" }}>
                        <Mic className="w-4 h-4" /> Explain with Voice
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border-2" style={{ borderColor: "#E2E8F0", color: "#64748B" }}>
                        <Eye className="w-4 h-4" /> See Example
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Solution Steps */}
              <div className="space-y-4">
                {steps.map((step, i) => (
                  <div key={step.num} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
                    <div className="flex items-center gap-4 p-5">
                      <div className="w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-white text-sm flex-shrink-0" style={{ background: `linear-gradient(135deg, ${step.color}, ${i < 2 ? "#7A5FFF" : step.color})` }}>
                        {step.num}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <p className="font-semibold" style={{ color: "#0F172A" }}>Step {step.num}: {step.title}</p>
                          <span className="text-xs px-2 py-0.5 rounded-lg font-mono font-bold" style={{ background: step.bg, color: step.color }}>{step.highlight}</span>
                        </div>
                        <p className="text-sm" style={{ color: "#64748B" }}>{step.content}</p>
                      </div>
                      <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: step.color }} />
                    </div>
                    {/* Visual for step 1 */}
                    {step.num === 1 && (
                      <div className="px-5 pb-4">
                        <div className="grid grid-cols-3 gap-3 p-3 rounded-xl" style={{ background: step.bg }}>
                          {[{ var: "a", val: "1", desc: "coefficient of x²" }, { var: "b", val: "-5", desc: "coefficient of x" }, { var: "c", val: "6", desc: "constant term" }].map(v => (
                            <div key={v.var} className="text-center">
                              <p className="text-2xl font-bold" style={{ color: step.color }}>{v.val}</p>
                              <p className="text-xs font-semibold" style={{ color: step.color }}>{v.var} =</p>
                              <p className="text-xs mt-0.5" style={{ color: "#64748B" }}>{v.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {/* Final Answer */}
                <div className="rounded-2xl p-5 shadow-sm" style={{ background: "linear-gradient(135deg, #F0FDF4, #ECFDF5)" }}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-green-500">
                        <CheckCircle className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold" style={{ color: "#0F172A" }}>Final Answer</p>
                        <p className="text-lg font-bold font-mono" style={{ color: "#22C55E" }}>x = 2  or  x = 3</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: "#22C55E" }}>
                        Try Yourself
                      </button>
                      <button className="px-4 py-2 rounded-xl text-sm font-semibold border-2" style={{ borderColor: "#22C55E", color: "#22C55E" }}>
                        <BookOpen className="w-4 h-4 inline mr-1" />
                        More Examples
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
