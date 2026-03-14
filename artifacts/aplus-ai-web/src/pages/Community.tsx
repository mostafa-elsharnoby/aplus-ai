import { useState } from "react";
import { Layout } from "@/components/Layout";
import { MessageSquare, ThumbsUp, Award, Crown, Send, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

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

export default function Community() {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filteredQuestions = activeFilter
    ? questions.filter(q => q.subject === activeFilter)
    : questions;

  return (
    <Layout title="Community" subtitle="Ask questions, help peers, climb the leaderboard">
      <div className="max-w-7xl mx-auto pb-12">
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card rounded-2xl lg:rounded-[2rem] p-4 lg:p-6 shadow-sm border border-border/60">
              <div className="flex items-center gap-3 lg:gap-4 mb-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0 bg-gradient-to-br from-primary to-secondary shadow-md">AH</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 border-2 rounded-2xl px-4 py-3 lg:px-5 lg:py-3.5 border-border focus-within:border-primary/50 focus-within:ring-4 ring-primary/10 transition-all">
                    <MessageSquare className="w-5 h-5 text-muted-foreground shrink-0 hidden sm:block" />
                    <input type="text" placeholder="Ask a question..." className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
                  </div>
                </div>
                <button className="p-3 lg:px-6 lg:py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center gap-2 shrink-0">
                  <Send className="w-4 h-4" /> <span className="hidden lg:inline">Post</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Math", "Science", "English", "Arabic", "History"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setActiveFilter(activeFilter === s ? null : s)}
                    className={cn(
                      "text-xs px-4 py-2 rounded-full font-bold transition-all",
                      activeFilter === s
                        ? "bg-primary text-white shadow-sm"
                        : "bg-accent text-primary hover:bg-primary/20"
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {filteredQuestions.map((q, qi) => (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: qi * 0.1 }}
                className="bg-card rounded-2xl lg:rounded-[2rem] p-5 lg:p-7 shadow-sm border border-border/60 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0 bg-gradient-to-br from-primary to-secondary shadow-md ring-2 ring-background">
                    {q.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-sm font-bold text-foreground">{q.author}</span>
                      <span className="text-xs text-muted-foreground">• {q.time}</span>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-accent text-primary font-bold">{q.subject}</span>
                    </div>
                    <p className="text-lg font-bold text-foreground">{q.question}</p>
                  </div>
                  <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-accent hover:bg-primary/20 transition-colors shrink-0">
                    <ThumbsUp className="w-4 h-4 text-primary" />
                    <span className="text-xs font-bold text-primary">{q.likes}</span>
                  </button>
                </div>

                <div className="ml-6 pl-6 border-l-2 border-primary/20 space-y-4">
                  <div className="p-5 rounded-2xl bg-gradient-to-br from-accent to-accent/50 border border-primary/10">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center bg-gradient-to-br from-primary to-secondary shadow-sm">
                        <img src={`${import.meta.env.BASE_URL}images/aplus-logo.png`} alt="AI" className="w-4 h-4 object-contain filter brightness-0 invert" />
                      </div>
                      <span className="text-xs font-bold text-primary">AI Tutor Answer</span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary font-bold">Verified</span>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed font-medium">{q.aiAnswer}</p>
                  </div>

                  {q.studentAnswers.map((ans, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 bg-accent text-primary ring-1 ring-primary/20">
                        {ans.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-xs font-bold text-foreground">{ans.author}</span>
                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{ans.text}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <ThumbsUp className="w-3.5 h-3.5 text-muted-foreground" />
                        <span className="text-xs font-bold text-muted-foreground">{ans.likes}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-4 pt-4 border-t border-border/50">
                  <span className="text-xs font-bold text-muted-foreground">{q.answers} answers</span>
                  <button className="text-xs font-bold text-primary hover:underline">Reply</button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="space-y-6">
            <div className="bg-card rounded-[2rem] p-7 shadow-sm border border-border/60 sticky top-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-amber-50 rounded-xl border border-amber-100">
                  <Crown className="w-6 h-6 text-amber-500 fill-amber-500/20" />
                </div>
                <h2 className="text-xl font-bold text-foreground">Leaderboard</h2>
              </div>

              <div className="space-y-3">
                {leaderboard.map((entry) => {
                  const isMe = entry.name === "Ahmed H.";
                  return (
                    <motion.div
                      whileHover={{ x: 4 }}
                      key={entry.rank}
                      className={cn(
                        "flex items-center gap-3 p-3.5 rounded-2xl transition-colors cursor-default",
                        isMe ? "bg-accent border border-primary/20 shadow-sm" : entry.rank <= 3 ? "bg-amber-50/50 border border-amber-100/50" : "hover:bg-muted/50"
                      )}
                    >
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-sm",
                        entry.rank === 1 ? "bg-amber-400 text-white" :
                        entry.rank === 2 ? "bg-slate-400 text-white" :
                        entry.rank === 3 ? "bg-amber-600 text-white" :
                        "bg-muted text-muted-foreground"
                      )}>
                        {entry.rank}
                      </div>
                      <div className={cn(
                        "w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 shadow-sm",
                        isMe ? "bg-gradient-to-br from-primary to-secondary ring-2 ring-primary/20" : "bg-slate-300"
                      )}>
                        {entry.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={cn("text-sm font-bold truncate", isMe ? "text-primary" : "text-foreground")}>{entry.name}</p>
                        <p className="text-xs text-muted-foreground font-medium">{entry.answers} answers • {entry.streak}d streak</p>
                      </div>
                      <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-lg">{entry.score.toLocaleString()}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="bg-card rounded-[2rem] p-7 shadow-sm border border-border/60">
              <h2 className="text-sm font-bold text-foreground mb-4 uppercase tracking-wider">Ranking Criteria</h2>
              <div className="space-y-3">
                {[
                  { label: "Quiz Scores", icon: Award, color: "text-primary", bg: "bg-primary/10" },
                  { label: "Community Answers", icon: MessageSquare, color: "text-blue-500", bg: "bg-blue-50" },
                  { label: "Study Streak", icon: TrendingUp, color: "text-green-500", bg: "bg-green-50" },
                ].map((c) => {
                  const Icon = c.icon;
                  return (
                    <div key={c.label} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border border-border/50">
                      <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", c.bg)}>
                        <Icon className={cn("w-4 h-4", c.color)} />
                      </div>
                      <span className="text-sm font-bold text-muted-foreground">{c.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
