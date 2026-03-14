import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Mic, Camera, Play, ChevronRight, Volume2, RotateCcw, Lightbulb, Pause } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const conversation = [
  { id: 1, speaker: "student", text: "Why do we divide when multiplying fractions?" },
  { id: 2, speaker: "ai", text: "Great question! Actually, we don't divide — we multiply straight across. The numerators multiply together and the denominators multiply together. Let me show you a diagram..." },
  { id: 3, speaker: "ai", text: "For example: 2/3 × 4/5 = (2×4)/(3×5) = 8/15", type: "formula" },
  { id: 4, speaker: "student", text: "Oh I see! But what about dividing fractions?" },
  { id: 5, speaker: "ai", text: "When dividing fractions, we flip the second fraction and multiply. This is called 'multiplying by the reciprocal.' I have a lesson clip that explains this perfectly!" },
];

export default function TutorHelper() {
  const [time, setTime] = useState(12 * 60 + 45); // 12:45 in seconds
  const [isListening, setIsListening] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const timer = setInterval(() => setTime(t => t + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleMicTap = () => {
    setIsListening(true);
  };
  const handleMicRelease = () => {
    setIsListening(false);
    toast({ title: "Processing audio...", description: "AI is generating a response." });
  };

  return (
    <Layout noScroll>
      <div className="flex flex-col h-full bg-background relative">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-3 lg:px-8 lg:py-5 bg-card/80 backdrop-blur-xl border-b border-border/60 shrink-0 z-10 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full border border-green-200 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#4ade80]" />
              <span className="text-xs font-bold uppercase tracking-wider">Live Session</span>
            </div>
            <div className="h-4 w-px bg-border hidden sm:block" />
            <span className="text-sm font-bold text-primary bg-primary/10 px-3 py-1 rounded-full hidden sm:block">Math • Fractions</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-lg font-mono font-bold px-4 py-2 rounded-xl bg-muted/50 text-foreground border border-border shadow-inner">
              {formatTime(time)}
            </div>
            <button className="px-5 py-2.5 rounded-xl text-sm font-bold text-destructive bg-destructive/10 hover:bg-destructive hover:text-white transition-all border border-destructive/20 shadow-sm">
              End Session
            </button>
          </div>
        </header>

        <div className="flex-1 flex overflow-hidden">
          {/* Main Chat Area */}
          <div className="flex-1 flex flex-col relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.05),transparent_50%)] pointer-events-none" />
            
            <div className="flex-1 overflow-y-auto custom-scrollbar p-4 lg:p-8 space-y-6 lg:space-y-8 flex flex-col pb-48 lg:pb-32">
              {/* AI Avatar Header */}
              <div className="flex flex-col items-center justify-center mb-6 relative">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse" />
                  <motion.div 
                    animate={isListening ? { scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] } : { y: [0, -5, 0] }}
                    transition={isListening ? { duration: 0.5, repeat: Infinity } : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-32 h-32 rounded-[2rem] flex items-center justify-center bg-gradient-to-br from-primary to-secondary shadow-2xl shadow-primary/30 ring-8 ring-card relative z-10"
                  >
                    <img src={`${import.meta.env.BASE_URL}images/aplus-logo.png`} alt="AI Tutor" className="w-16 h-16 object-contain drop-shadow-lg filter brightness-0 invert" />
                  </motion.div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-green-500 border-4 border-card flex items-center justify-center z-20 shadow-lg">
                    <div className="w-2.5 h-2.5 rounded-full bg-white animate-pulse" />
                  </div>
                </div>

                <AnimatePresence>
                  {!isListening && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="flex items-center gap-2 mt-6 px-4 py-2 rounded-full bg-accent border border-primary/10 shadow-sm"
                    >
                      <div className="flex gap-1 items-end h-3">
                        {[0, 1, 2].map(i => (
                          <motion.div 
                            key={i} 
                            className="w-1.5 rounded-full bg-primary"
                            animate={{ height: ["40%", "100%", "40%"] }}
                            transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
                          />
                        ))}
                      </div>
                      <span className="text-sm font-bold text-primary">AI Tutor is speaking...</span>
                    </motion.div>
                  )}
                  {isListening && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="flex items-center gap-2 mt-6 px-4 py-2 rounded-full bg-amber-50 border border-amber-200 shadow-sm text-amber-600"
                    >
                      <Mic className="w-4 h-4 animate-pulse" />
                      <span className="text-sm font-bold">Listening to you...</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Chat Messages */}
              <div className="max-w-3xl mx-auto w-full space-y-6 flex-1">
                {conversation.map((msg, i) => {
                  const isStudent = msg.speaker === "student";
                  return (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      key={msg.id} 
                      className={cn("flex gap-4", isStudent ? "flex-row-reverse" : "flex-row")}
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-2xl flex items-center justify-center text-sm font-display font-bold shrink-0 shadow-md ring-2 ring-background",
                        isStudent 
                          ? "bg-muted text-muted-foreground" 
                          : "bg-gradient-to-br from-primary to-secondary text-white"
                      )}>
                        {isStudent ? "AH" : "AI"}
                      </div>
                      <div className={cn(
                        "px-6 py-4 rounded-3xl max-w-[85%] shadow-sm relative group",
                        isStudent 
                          ? "bg-foreground text-background rounded-tr-sm" 
                          : msg.type === "formula" 
                            ? "bg-accent border border-primary/20 rounded-tl-sm"
                            : "bg-card border border-border/50 rounded-tl-sm hover:shadow-md transition-shadow"
                      )}>
                        {!isStudent && (
                           <button className="absolute -right-10 top-1/2 -translate-y-1/2 p-2 rounded-full bg-card shadow-sm border border-border text-muted-foreground hover:text-primary opacity-0 group-hover:opacity-100 transition-all">
                             <Play className="w-3 h-3 fill-current" />
                           </button>
                        )}
                        <p className={cn(
                          "text-[15px] leading-relaxed", 
                          msg.type === "formula" ? "font-mono font-bold text-primary text-center text-lg tracking-wider py-2" : 
                          isStudent ? "font-medium" : "text-foreground font-medium"
                        )}>
                          {msg.text}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="absolute bottom-0 left-0 right-0 bg-background/80 backdrop-blur-2xl border-t border-border/60 p-4 pb-20 lg:p-6 lg:pb-6 z-20">
              <div className="max-w-3xl mx-auto flex items-center justify-between gap-2 lg:gap-4">
                <div className="flex gap-2 lg:gap-3">
                  <button className="flex items-center justify-center w-11 h-11 lg:w-14 lg:h-14 rounded-2xl bg-card border-2 border-border hover:border-primary/50 hover:bg-accent text-muted-foreground hover:text-primary transition-all shadow-sm group" title="Scan problem">
                    <Camera className="w-5 h-5 lg:w-6 lg:h-6 group-hover:scale-110 transition-transform" />
                  </button>
                  <button className="flex items-center justify-center w-11 h-11 lg:w-14 lg:h-14 rounded-2xl bg-card border-2 border-border hover:border-amber-500/50 hover:bg-amber-50 text-muted-foreground hover:text-amber-500 transition-all shadow-sm group" title="Get a hint">
                    <Lightbulb className="w-5 h-5 lg:w-6 lg:h-6 group-hover:scale-110 transition-transform" />
                  </button>
                </div>

                <div className="flex flex-col items-center -mt-6 lg:-mt-8 relative z-30">
                  <motion.button 
                    onMouseDown={handleMicTap}
                    onMouseUp={handleMicRelease}
                    onMouseLeave={handleMicRelease}
                    onTouchStart={handleMicTap}
                    onTouchEnd={handleMicRelease}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={cn(
                      "w-16 h-16 lg:w-20 lg:h-20 rounded-full shadow-2xl flex items-center justify-center transition-colors duration-300 relative",
                      isListening ? "bg-red-500 shadow-red-500/50" : "bg-gradient-to-br from-primary to-secondary shadow-primary/40"
                    )}
                  >
                    {isListening ? <Pause className="w-7 h-7 lg:w-8 lg:h-8 text-white fill-white" /> : <Mic className="w-7 h-7 lg:w-8 lg:h-8 text-white" />}
                    <div className="absolute inset-0 rounded-full border-4 border-white/20" />
                    {isListening && <div className="absolute inset-0 rounded-full border-4 border-red-500 opacity-50 animate-ping" />}
                  </motion.button>
                  <span className="text-[10px] lg:text-[11px] font-bold text-muted-foreground uppercase tracking-wider mt-2 lg:mt-3 bg-muted px-3 py-1 rounded-full">
                    {isListening ? "Release to Send" : "Hold to Speak"}
                  </span>
                </div>

                <div className="flex gap-2 lg:gap-3">
                  <button className="flex items-center justify-center w-11 h-11 lg:w-14 lg:h-14 rounded-2xl bg-card border-2 border-border hover:border-primary/50 hover:bg-accent text-muted-foreground hover:text-primary transition-all shadow-sm group" title="Repeat last phrase">
                    <RotateCcw className="w-5 h-5 lg:w-6 lg:h-6 group-hover:-rotate-45 transition-transform" />
                  </button>
                  <button className="flex items-center justify-center w-11 h-11 lg:w-14 lg:h-14 rounded-2xl bg-card border-2 border-border hover:border-primary/50 hover:bg-accent text-muted-foreground hover:text-primary transition-all shadow-sm group" title="Explain differently">
                    <Volume2 className="w-5 h-5 lg:w-6 lg:h-6 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex w-[360px] border-l border-border bg-card flex-col shrink-0 shadow-[-4px_0_24px_rgba(0,0,0,0.02)] z-10">
            <div className="p-6 border-b border-border/50 bg-background/50">
              <h3 className="text-lg font-display font-bold text-foreground flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-amber-500" />
                AI Tools & Diagrams
              </h3>
              <p className="text-sm text-muted-foreground mt-1 font-medium">Visual aids generated by your tutor</p>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
              {/* Diagram */}
              <div className="rounded-[1.5rem] p-5 bg-gradient-to-br from-accent to-accent/50 border border-primary/10 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="p-1.5 bg-white rounded-lg shadow-sm text-primary hover:bg-primary hover:text-white transition-colors"><ChevronRight className="w-4 h-4" /></button>
                </div>
                <p className="text-xs font-bold text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> Active Diagram
                </p>
                <div className="bg-white rounded-xl p-4 shadow-sm border border-primary/5">
                  <svg viewBox="0 0 200 120" className="w-full drop-shadow-sm">
                    <rect x="10" y="10" width="80" height="40" rx="12" fill="#7C3AED" opacity="0.1" stroke="#7C3AED" strokeWidth="2" />
                    <text x="50" y="36" textAnchor="middle" fontSize="16" fontFamily="monospace" fontWeight="bold" fill="#7C3AED">2/3</text>
                    <text x="100" y="36" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#0F172A">×</text>
                    <rect x="110" y="10" width="80" height="40" rx="12" fill="#22C55E" opacity="0.1" stroke="#22C55E" strokeWidth="2" />
                    <text x="150" y="36" textAnchor="middle" fontSize="16" fontFamily="monospace" fontWeight="bold" fill="#22C55E">4/5</text>
                    
                    <line x1="100" y1="58" x2="100" y2="72" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 2" />
                    <polygon points="96,70 104,70 100,78" fill="#94A3B8" />
                    
                    <rect x="50" y="82" width="100" height="36" rx="12" fill="#F59E0B" opacity="0.1" stroke="#F59E0B" strokeWidth="2" />
                    <text x="100" y="106" textAnchor="middle" fontSize="16" fontFamily="monospace" fontWeight="bold" fill="#D97706">8/15</text>
                  </svg>
                </div>
              </div>

              {/* Suggested Video */}
              <div className="rounded-[1.5rem] p-5 border border-border shadow-sm bg-card hover:shadow-md transition-all">
                <div className="flex items-center gap-2 mb-4">
                  <Play className="w-4 h-4 text-primary fill-primary/20" />
                  <p className="text-sm font-bold text-foreground uppercase tracking-wider">Suggested Clip</p>
                </div>
                <div className="rounded-xl overflow-hidden bg-gradient-to-br from-[#1a1035] to-[#2d1b69] relative group cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1596496050827-8299e0220de1?w=400&auto=format&fit=crop&q=60" alt="Math abstract" className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-overlay" />
                  <div className="p-4 flex items-center gap-4 relative z-10">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 text-white fill-white" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white leading-tight">Fractions Lesson 2</p>
                      <p className="text-xs text-primary-foreground/70 font-mono mt-1">Jump to 3:10</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* History */}
              <div className="rounded-[1.5rem] p-5 bg-muted/30 border border-border/50">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-4">Session History</p>
                <div className="space-y-4">
                  {[
                    "Asked about fraction multiplication rules",
                    "Diagram: cross multiplication visual generated",
                    "Suggested Lesson 2 clip at 3:10",
                    "Currently explaining reciprocals for division..."
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3 text-sm font-medium text-muted-foreground group cursor-default">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/40 mt-1.5 shrink-0 group-hover:bg-primary transition-colors" />
                      <p className="leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
