import { MessageSquare, ThumbsUp, Award, Crown, Send, TrendingUp } from "lucide-react";
import { Sidebar } from "./_shared/Sidebar";

const questions = [
  {
    id: 1,
    author: "Ahmed H.",
    avatar: "AH",
    question: "How do I simplify fractions?",
    subject: "Math",
    time: "2 hours ago",
    answers: 3,
    likes: 8,
    aiAnswer: "To simplify fractions, divide both the numerator and denominator by their Greatest Common Factor (GCF). For example: 6/8 → GCF is 2 → 6÷2 / 8÷2 = 3/4.",
    studentAnswers: [
      { author: "Sara M.", avatar: "SM", text: "Find the biggest number that divides both top and bottom evenly!", likes: 4 },
      { author: "Omar K.", avatar: "OK", text: "I like to use prime factorization — it always works for me.", likes: 2 },
    ],
  },
  {
    id: 2,
    author: "Fatima A.",
    avatar: "FA",
    question: "Can someone explain photosynthesis simply?",
    subject: "Science",
    time: "5 hours ago",
    answers: 5,
    likes: 12,
    aiAnswer: "Photosynthesis is how plants make food using sunlight, water, and CO₂. The formula: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂",
    studentAnswers: [
      { author: "Ahmed H.", avatar: "AH", text: "Think of it like a plant cooking — sunlight is the stove, water and air are ingredients, and sugar is the meal!", likes: 7 },
    ],
  },
];

const leaderboard = [
  { rank: 1, name: "Sara M.", score: 4250, answers: 45, streak: 28, avatar: "SM" },
  { rank: 2, name: "Omar K.", score: 3890, answers: 38, streak: 21, avatar: "OK" },
  { rank: 3, name: "Ahmed H.", score: 2840, answers: 22, streak: 12, avatar: "AH" },
  { rank: 4, name: "Fatima A.", score: 2650, answers: 19, streak: 15, avatar: "FA" },
  { rank: 5, name: "Youssef R.", score: 2100, answers: 14, streak: 8, avatar: "YR" },
];

export function QuizMode() {
  return (
    <div className="flex min-h-screen" style={{ background: "#F8F7FC", fontFamily: "'Inter', sans-serif" }}>
      <Sidebar active="community" />

      <main className="flex-1 overflow-auto">
        <div className="flex items-center justify-between px-8 py-5 bg-white border-b border-slate-100 sticky top-0 z-10">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "#0F172A" }}>Community</h1>
            <p className="text-sm mt-0.5" style={{ color: "#64748B" }}>Ask questions, help peers, climb the leaderboard</p>
          </div>
        </div>

        <div className="px-8 py-6">
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 space-y-5">
              <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>AH</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 border-2 rounded-2xl px-4 py-3" style={{ borderColor: "#E2E8F0" }}>
                      <MessageSquare className="w-4 h-4" style={{ color: "#94A3B8" }} />
                      <span className="text-sm" style={{ color: "#94A3B8" }}>Ask a question to the community...</span>
                    </div>
                  </div>
                  <button className="px-5 py-3 rounded-2xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                    <Send className="w-4 h-4 inline mr-1" /> Post
                  </button>
                </div>
                <div className="flex gap-2">
                  {["Math", "Science", "English", "Arabic", "History"].map((s) => (
                    <span key={s} className="text-xs px-3 py-1 rounded-full cursor-pointer" style={{ background: "#F5F3FF", color: "#7C3AED" }}>{s}</span>
                  ))}
                </div>
              </div>

              {questions.map((q) => (
                <div key={q.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                      style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>{q.avatar}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-semibold" style={{ color: "#0F172A" }}>{q.author}</span>
                        <span className="text-xs" style={{ color: "#94A3B8" }}>• {q.time}</span>
                        <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "#F5F3FF", color: "#7C3AED" }}>{q.subject}</span>
                      </div>
                      <p className="text-base font-semibold" style={{ color: "#0F172A" }}>{q.question}</p>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-1 rounded-lg cursor-pointer" style={{ background: "#F5F3FF" }}>
                      <ThumbsUp className="w-3.5 h-3.5" style={{ color: "#7C3AED" }} />
                      <span className="text-xs font-semibold" style={{ color: "#7C3AED" }}>{q.likes}</span>
                    </div>
                  </div>

                  <div className="ml-4 pl-4 border-l-2 space-y-3" style={{ borderColor: "#EDE9FE" }}>
                    <div className="p-4 rounded-2xl" style={{ background: "linear-gradient(135deg, #F5F3FF, #EDE9FE)" }}>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
                          <img src="/__mockup/images/aplus-logo.png" alt="AI" className="w-4 h-4 object-contain" />
                        </div>
                        <span className="text-xs font-bold" style={{ color: "#7C3AED" }}>AI Tutor Answer</span>
                        <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "#DDD6FE", color: "#7C3AED" }}>Verified</span>
                      </div>
                      <p className="text-sm" style={{ color: "#0F172A" }}>{q.aiAnswer}</p>
                    </div>

                    {q.studentAnswers.map((ans, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: "#FAFAFA" }}>
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{ background: "#EDE9FE", color: "#7C3AED" }}>{ans.avatar}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-semibold" style={{ color: "#0F172A" }}>{ans.author}</span>
                          </div>
                          <p className="text-sm" style={{ color: "#475569" }}>{ans.text}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <ThumbsUp className="w-3 h-3" style={{ color: "#94A3B8" }} />
                          <span className="text-xs" style={{ color: "#94A3B8" }}>{ans.likes}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center gap-3 pt-3 border-t border-slate-100">
                    <span className="text-xs" style={{ color: "#64748B" }}>{q.answers} answers</span>
                    <button className="text-xs font-medium" style={{ color: "#7C3AED" }}>Reply</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-5">
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 mb-4">
                  <Crown className="w-5 h-5" style={{ color: "#F59E0B" }} />
                  <h2 className="text-base font-bold" style={{ color: "#0F172A" }}>Leaderboard</h2>
                </div>

                <div className="space-y-2">
                  {leaderboard.map((entry) => (
                    <div key={entry.rank} className={`flex items-center gap-3 p-3 rounded-xl ${entry.rank <= 3 ? "" : ""}`}
                      style={{ background: entry.name === "Ahmed H." ? "#F5F3FF" : entry.rank <= 3 ? "#FFFBEB" : "transparent" }}>
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                        style={{
                          background: entry.rank === 1 ? "#F59E0B" : entry.rank === 2 ? "#94A3B8" : entry.rank === 3 ? "#D97706" : "#F1F5F9",
                          color: entry.rank <= 3 ? "white" : "#64748B"
                        }}>
                        {entry.rank}
                      </div>
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                        style={{ background: entry.name === "Ahmed H." ? "linear-gradient(135deg, #7C3AED, #A855F7)" : "#CBD5E1" }}>
                        {entry.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold truncate" style={{ color: entry.name === "Ahmed H." ? "#7C3AED" : "#0F172A" }}>{entry.name}</p>
                        <p className="text-xs" style={{ color: "#94A3B8" }}>{entry.answers} answers • {entry.streak}d streak</p>
                      </div>
                      <span className="text-xs font-bold" style={{ color: "#7C3AED" }}>{entry.score.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <h2 className="text-sm font-bold mb-3" style={{ color: "#0F172A" }}>Ranking Criteria</h2>
                <div className="space-y-2">
                  {[
                    { label: "Quiz Scores", icon: Award, color: "#7C3AED" },
                    { label: "Community Answers", icon: MessageSquare, color: "#3B82F6" },
                    { label: "Study Streak", icon: TrendingUp, color: "#22C55E" },
                  ].map((c) => {
                    const Icon = c.icon;
                    return (
                      <div key={c.label} className="flex items-center gap-2 p-2 rounded-lg" style={{ background: "#F8FAFC" }}>
                        <Icon className="w-4 h-4" style={{ color: c.color }} />
                        <span className="text-xs font-medium" style={{ color: "#64748B" }}>{c.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
