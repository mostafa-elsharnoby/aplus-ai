import { Mic, Zap, Flame, CheckCircle, X, HelpCircle, ChevronRight, Star } from "lucide-react";
import { Sidebar } from "./_shared/Sidebar";
import { Mascot } from "./_shared/Mascot";

const options = [
  { id: "A", text: "x = 2 or x = 3", correct: true },
  { id: "B", text: "x = 1 or x = 6", correct: false },
  { id: "C", text: "x = -2 or x = -3", correct: false },
  { id: "D", text: "x = 5 or x = 1", correct: false },
];

export function QuizMode() {
  const selectedAnswer = "A";
  const isCorrect = true;

  return (
    <div className="flex min-h-screen" style={{ background: "#F5F7FB", fontFamily: "'Inter', sans-serif" }}>
      <Sidebar active="study" />

      <main className="flex-1 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-4 bg-white border-b border-slate-100 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-sm font-semibold" style={{ color: "#0F172A" }}>Math Quiz • Quadratic Equations</p>
              <p className="text-xs" style={{ color: "#64748B" }}>Question 4 of 10</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{ background: "#EEF4FF" }}>
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-bold text-orange-500">3 streak</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{ background: "#EEF4FF" }}>
              <Zap className="w-4 h-4" style={{ color: "#2E7BFF" }} />
              <span className="text-sm font-bold" style={{ color: "#2E7BFF" }}>+80 XP</span>
            </div>
            <div className="text-sm font-mono px-3 py-1.5 rounded-xl font-bold" style={{ background: "#FFF4EF", color: "#FF6B35" }}>
              ⏱ 1:23
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2" style={{ background: "#E2E8F0" }}>
          <div className="h-2 transition-all" style={{ width: "40%", background: "linear-gradient(90deg, #2E7BFF, #7A5FFF)" }} />
        </div>

        <div className="max-w-3xl mx-auto px-8 py-8">
          {/* Question Card */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden mb-6">
            <div className="p-6 border-b border-slate-100">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "#EEF4FF", color: "#2E7BFF" }}>QUESTION 4</span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "#F5F3FF", color: "#7A5FFF" }}>Medium</span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{ background: "#FFFBEB", color: "#D97706" }}>+20 XP</span>
              </div>
              <h2 className="text-xl font-bold mb-2" style={{ color: "#0F172A" }}>
                What are the solutions to the quadratic equation:
              </h2>
              <div className="inline-block px-6 py-3 rounded-2xl" style={{ background: "#F5F7FB" }}>
                <p className="text-2xl font-bold font-mono" style={{ color: "#2E7BFF" }}>x² - 5x + 6 = 0</p>
              </div>
            </div>

            {/* Answer options */}
            <div className="p-6 space-y-3">
              {options.map((opt) => {
                const isSelected = opt.id === selectedAnswer;
                const isWrong = isSelected && !opt.correct;
                return (
                  <div
                    key={opt.id}
                    className="flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all"
                    style={{
                      borderColor: isSelected && opt.correct ? "#22C55E" : isWrong ? "#EF4444" : "#E2E8F0",
                      background: isSelected && opt.correct ? "#F0FDF4" : isWrong ? "#FEF2F2" : "#FAFAFA",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
                      style={{
                        background: isSelected && opt.correct ? "#22C55E" : isWrong ? "#EF4444" : "#E2E8F0",
                        color: isSelected ? "white" : "#64748B",
                      }}
                    >
                      {isSelected && opt.correct ? <CheckCircle className="w-5 h-5" /> : isWrong ? <X className="w-5 h-5" /> : opt.id}
                    </div>
                    <p
                      className="font-medium font-mono flex-1"
                      style={{ color: isSelected && opt.correct ? "#15803D" : isWrong ? "#DC2626" : "#0F172A" }}
                    >
                      {opt.text}
                    </p>
                    {isSelected && opt.correct && (
                      <span className="text-xs font-semibold px-2 py-1 rounded-lg" style={{ background: "#DCFCE7", color: "#15803D" }}>Correct! ✓</span>
                    )}
                  </div>
                );
              })}

              {/* Voice answer button */}
              <div className="flex items-center gap-3 p-4 rounded-2xl border-2 border-dashed cursor-pointer" style={{ borderColor: "#C7D7FD", background: "#EEF4FF" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #2E7BFF, #7A5FFF)" }}>
                  <Mic className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: "#2E7BFF" }}>Answer with Voice</p>
                  <p className="text-xs" style={{ color: "#64748B" }}>Click or hold to speak your answer</p>
                </div>
              </div>
            </div>
          </div>

          {/* Correct answer celebration */}
          {isCorrect && (
            <div className="bg-white rounded-3xl shadow-sm border-2 overflow-hidden mb-6" style={{ borderColor: "#22C55E" }}>
              <div className="p-6">
                <div className="flex items-start gap-5">
                  <Mascot size="md" speaking={true} message="Amazing! You nailed it! 🎉" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-6 h-6" style={{ color: "#22C55E" }} />
                      <h3 className="text-lg font-bold" style={{ color: "#22C55E" }}>Excellent Answer!</h3>
                    </div>
                    <p className="text-sm mb-4" style={{ color: "#64748B" }}>
                      Correct! x = 2 and x = 3 are both solutions. You can verify by substituting: (2)² - 5(2) + 6 = 4 - 10 + 6 = 0 ✓
                    </p>

                    {/* XP gained animation */}
                    <div className="flex items-center gap-3 p-3 rounded-2xl" style={{ background: "linear-gradient(135deg, #FFFBEB, #FEF9C3)" }}>
                      <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                      <div>
                        <p className="text-sm font-bold" style={{ color: "#D97706" }}>+20 XP Earned!</p>
                        <p className="text-xs" style={{ color: "#92400E" }}>Streak bonus: +5 XP • Speed bonus: +5 XP</p>
                      </div>
                      <div className="ml-auto text-right">
                        <p className="text-xs" style={{ color: "#64748B" }}>Total XP</p>
                        <p className="text-lg font-bold" style={{ color: "#D97706" }}>2,870</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Quiz stats row */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {[
              { label: "Correct", value: "3", color: "#22C55E", bg: "#F0FDF4" },
              { label: "Wrong", value: "0", color: "#EF4444", bg: "#FEF2F2" },
              { label: "Skipped", value: "0", color: "#F59E0B", bg: "#FFFBEB" },
              { label: "Accuracy", value: "100%", color: "#7A5FFF", bg: "#F5F3FF" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 text-center">
                <p className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</p>
                <p className="text-xs mt-1" style={{ color: "#64748B" }}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-4">
            <button className="flex items-center gap-2 px-6 py-3 rounded-2xl border-2 border-slate-200 text-sm font-semibold" style={{ color: "#64748B" }}>
              <HelpCircle className="w-4 h-4" /> Get Hint
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-white font-bold text-base" style={{ background: "linear-gradient(135deg, #2E7BFF, #7A5FFF)" }}>
              Next Question <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
