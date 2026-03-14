import { useState } from "react";
import { Layout } from "@/components/Layout";
import { CheckCircle, Camera, ChevronRight, Lightbulb, BarChart3, Edit3, Send } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const subjects = [
  { name: "Math", icon: "📐" },
  { name: "Science", icon: "🔬" },
  { name: "English", icon: "📖" },
  { name: "Arabic", icon: "🕌" },
  { name: "History", icon: "🏛️" },
];

const topics = [
  { name: "Fractions", questions: 45 },
  { name: "Decimals", questions: 32 },
  { name: "Algebra", questions: 58 },
  { name: "Geometry", questions: 40 },
];

export default function QuestionBank() {
  const [activeSubject, setActiveSubject] = useState("Math");
  const [activeTopic, setActiveTopic] = useState("Fractions");
  const [isFreeTextSubmitted, setIsFreeTextSubmitted] = useState(false);
  const [mcqAnswer, setMcqAnswer] = useState<string | null>(null);
  const { toast } = useToast();

  const handleNext = () => {
    toast({ title: "Loading Next Question...", description: "Adapting difficulty based on your performance." });
    setMcqAnswer(null);
  };

  const handleSubmitText = () => {
    if (isFreeTextSubmitted) return;
    setIsFreeTextSubmitted(true);
    toast({ title: "Evaluating Answer...", description: "AI is analyzing your step-by-step solution." });
  };

  return (
    <Layout 
      title="Question Bank" 
      subtitle="Practice questions and test your knowledge"
      extraHeader={
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent border border-primary/20 shadow-sm cursor-help"
        >
          <BarChart3 className="w-5 h-5 text-primary" />
          <span className="text-sm font-bold text-primary">Adaptive Level: Medium</span>
        </motion.div>
      }
    >
      <div className="space-y-8 max-w-7xl mx-auto">
        {/* Filters */}
        <div className="space-y-6">
          <div className="flex flex-wrap gap-3">
            {subjects.map((subj) => {
              const isActive = activeSubject === subj.name;
              return (
                <motion.div 
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  key={subj.name} 
                  onClick={() => setActiveSubject(subj.name)}
                  className={cn(
                    "flex items-center gap-2.5 px-5 py-3 rounded-2xl cursor-pointer transition-all duration-300 font-bold shadow-sm",
                    isActive 
                      ? "bg-gradient-to-br from-primary to-secondary text-white shadow-primary/25 ring-2 ring-primary/20 ring-offset-2 ring-offset-background" 
                      : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground border border-border"
                  )}
                >
                  <span className="text-xl drop-shadow-sm">{subj.icon}</span>
                  <span className="text-sm tracking-wide">{subj.name}</span>
                </motion.div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2">
            {topics.map((topic) => {
              const isActive = activeTopic === topic.name;
              return (
                <button 
                  key={topic.name} 
                  onClick={() => setActiveTopic(topic.name)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200",
                    isActive 
                      ? "bg-primary/10 text-primary border border-primary/20" 
                      : "bg-transparent text-muted-foreground hover:bg-muted border border-transparent"
                  )}
                >
                  {topic.name} <span className={cn("text-xs px-1.5 py-0.5 rounded-md ml-1", isActive ? "bg-primary/20" : "bg-muted-foreground/10")}>{topic.questions}</span>
                </button>
              );
            })}
            <button className="px-4 py-2 rounded-xl text-sm font-bold text-muted-foreground hover:bg-muted hover:text-foreground transition-all">
              Entire Subject
            </button>
          </div>
        </div>

        {/* Question Grid */}
        <div className="grid xl:grid-cols-3 gap-6">
          {/* Card 1: MCQ */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-card rounded-[2rem] p-7 shadow-sm border border-border/60 flex flex-col hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -z-10 transition-colors group-hover:bg-primary/10" />
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-accent text-primary shadow-sm">
                <CheckCircle className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-bold text-foreground">Multiple Choice</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6 font-medium">Select the correct answer</p>

            <div className="flex-1 p-5 rounded-2xl bg-muted/40 border border-border/50 flex flex-col relative">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-primary/10 text-primary uppercase tracking-wider">Q1</span>
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{activeTopic}</span>
              </div>
              <p className="text-xl font-display font-bold text-foreground mb-6">What is 6 × 7?</p>
              
              <div className="space-y-3 flex-1">
                {[
                  { id: "A", text: "42", correct: true },
                  { id: "B", text: "36", correct: false },
                  { id: "C", text: "48", correct: false },
                  { id: "D", text: "35", correct: false },
                ].map((opt) => {
                  const isSelected = mcqAnswer === opt.id;
                  const showStatus = mcqAnswer !== null;
                  return (
                    <div 
                      key={opt.id} 
                      onClick={() => !showStatus && setMcqAnswer(opt.id)}
                      className={cn(
                        "flex items-center gap-4 p-3.5 rounded-xl border-2 cursor-pointer transition-all duration-200",
                        showStatus && opt.correct ? "border-green-500 bg-green-50 shadow-sm" :
                        showStatus && isSelected && !opt.correct ? "border-red-500 bg-red-50" :
                        !showStatus && isSelected ? "border-primary bg-primary/5" :
                        !showStatus ? "border-border hover:border-primary/40 hover:bg-card bg-card" : "border-border/50 bg-background/50 opacity-60"
                      )}
                    >
                      <div className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shadow-sm transition-colors",
                        showStatus && opt.correct ? "bg-green-500 text-white" :
                        showStatus && isSelected && !opt.correct ? "bg-red-500 text-white" : "bg-muted text-muted-foreground"
                      )}>
                        {showStatus && opt.correct ? "✓" : opt.id}
                      </div>
                      <span className={cn("text-sm font-bold", showStatus && opt.correct ? "text-green-700" : showStatus && isSelected && !opt.correct ? "text-red-700" : "text-foreground")}>
                        {opt.text}
                      </span>
                    </div>
                  );
                })}
              </div>

              <AnimatePresence>
                {mcqAnswer && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "mt-4 flex items-center gap-2 p-3 rounded-xl font-bold text-sm",
                      mcqAnswer === "A" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    )}
                  >
                    {mcqAnswer === "A" ? <><CheckCircle className="w-5 h-5" /> Correct! +10 XP</> : "Incorrect. Try again!"}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <button 
              onClick={handleNext}
              disabled={!mcqAnswer}
              className="mt-4 w-full py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed group flex items-center justify-center gap-2"
            >
              Next Question <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Card 2: Free Text */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-card rounded-[2rem] p-7 shadow-sm border border-border/60 flex flex-col hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-blue-50 text-blue-500 shadow-sm">
                <Edit3 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-bold text-foreground">Free Text Answer</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6 font-medium">Write your step-by-step solution</p>

            <div className="flex-1 p-5 rounded-2xl bg-muted/40 border border-border/50 flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-blue-100 text-blue-600 uppercase tracking-wider">Q2</span>
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Algebra</span>
              </div>
              <p className="text-sm font-semibold text-muted-foreground mb-3">Solve the equation:</p>
              <div className="bg-card py-4 rounded-xl shadow-sm border border-border/50 flex justify-center items-center mb-5">
                <p className="text-2xl font-mono font-bold text-primary tracking-widest">2x + 4 = 10</p>
              </div>

              <div className={cn(
                "border-2 rounded-xl p-4 mb-4 transition-all duration-300 shadow-inner bg-card flex-1",
                isFreeTextSubmitted ? "border-green-500/30" : "border-primary/20 focus-within:border-primary focus-within:ring-4 ring-primary/10"
              )}>
                <textarea 
                  className="w-full h-full bg-transparent resize-none outline-none font-mono text-base font-bold text-foreground placeholder:text-muted-foreground/50"
                  defaultValue="2x = 10 - 4&#10;2x = 6&#10;x = 3"
                  readOnly={isFreeTextSubmitted}
                />
              </div>

              <AnimatePresence>
                {isFreeTextSubmitted && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-200 shadow-sm"
                  >
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-bold text-green-700 mb-1">AI Evaluation: Perfect!</p>
                      <p className="text-xs text-green-600/80 font-medium leading-relaxed">Your steps are clear and correct. 2(3) + 4 = 6 + 4 = 10 ✓</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <div className="mt-4 flex gap-3">
              <button className="flex-1 py-3.5 rounded-xl text-sm font-bold text-muted-foreground bg-card border-2 border-border hover:bg-muted hover:border-border/80 transition-all flex items-center justify-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-500" /> Hint
              </button>
              <button 
                onClick={handleSubmitText}
                disabled={isFreeTextSubmitted}
                className="flex-[2] py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isFreeTextSubmitted ? "Evaluated" : <><Send className="w-4 h-4" /> Submit Answer</>}
              </button>
            </div>
          </motion.div>

          {/* Card 3: Camera */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="bg-card rounded-[2rem] p-7 shadow-sm border border-border/60 flex flex-col hover:shadow-xl transition-all duration-300 relative"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full blur-2xl -z-10" />
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-amber-50 text-amber-500 shadow-sm">
                <Camera className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-bold text-foreground">Camera Answer</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6 font-medium">Scan your handwritten solution</p>

            <div className="rounded-2xl overflow-hidden mb-6 bg-[#0F172A] aspect-[4/3] relative shadow-inner flex flex-col border border-border">
              <img src="https://images.unsplash.com/photo-1633526543814-9718c8922b7a?w=800&auto=format&fit=crop&q=60" alt="Math notebook" className="absolute inset-0 w-full h-full object-cover opacity-50" />
              <div className="absolute inset-0 bg-black/20" />
              
              <div className="relative w-full h-full flex flex-col items-center justify-center p-6">
                {/* Scanner Frame */}
                <div className="absolute inset-6 rounded-xl border-2 border-dashed border-primary/60 animate-pulse bg-primary/5">
                  <div className="absolute -top-1.5 -left-1.5 w-6 h-6 border-t-4 border-l-4 border-primary rounded-tl-lg" />
                  <div className="absolute -top-1.5 -right-1.5 w-6 h-6 border-t-4 border-r-4 border-primary rounded-tr-lg" />
                  <div className="absolute -bottom-1.5 -left-1.5 w-6 h-6 border-b-4 border-l-4 border-primary rounded-bl-lg" />
                  <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 border-b-4 border-r-4 border-primary rounded-br-lg" />
                </div>

                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white/95 backdrop-blur-md rounded-xl p-4 text-center shadow-2xl relative z-10 w-full max-w-[200px]"
                >
                  <p className="text-xl font-mono font-bold text-primary">x = 3</p>
                  <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground mt-2">Detected Answer</p>
                </motion.div>

                <div className="absolute bottom-4 inset-x-0 flex justify-center">
                  <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/90 backdrop-blur shadow-lg border border-white/20">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_#4ade80]" />
                    <span className="text-xs text-white font-bold tracking-wide">Processing scan...</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 mt-auto">
              <button 
                onClick={() => toast({ title: "Camera Starting", description: "Requesting camera permissions..." })}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold text-white bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
              >
                <Camera className="w-5 h-5 fill-white/20" /> Open Camera
              </button>
              
              <div className="flex items-center justify-center gap-2 p-3 rounded-xl bg-accent border border-primary/10">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary p-1 flex items-center justify-center shadow-sm">
                   <img src={`${import.meta.env.BASE_URL}images/aplus-logo.png`} alt="AI" className="w-full h-full object-contain filter brightness-0 invert" />
                </div>
                <span className="text-xs font-bold text-primary">AI validates your written work</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { label: "Questions Answered", value: "128", color: "text-primary", bg: "bg-primary/10", shadow: "shadow-primary/5" },
            { label: "Accuracy Rate", value: "87%", color: "text-green-600", bg: "bg-green-50", shadow: "shadow-green-500/5" },
            { label: "Current Streak", value: "5 Days", color: "text-orange-500", bg: "bg-orange-50", shadow: "shadow-orange-500/5" },
            { label: "XP Earned Today", value: "+120", color: "text-blue-600", bg: "bg-blue-50", shadow: "shadow-blue-500/5" },
          ].map((stat) => (
            <motion.div 
              whileHover={{ y: -2 }}
              key={stat.label} 
              className={cn("rounded-3xl p-6 border border-border/50 text-center flex flex-col justify-center transition-all", stat.bg, stat.shadow)}
            >
              <p className={cn("text-3xl font-display font-extrabold mb-1 drop-shadow-sm", stat.color)}>{stat.value}</p>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
