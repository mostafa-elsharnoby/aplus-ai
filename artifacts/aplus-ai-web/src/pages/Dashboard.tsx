import { Layout } from "@/components/Layout";
import { TrendingUp, Clock, Flame, Zap, Award, AlertCircle, Star, BookOpen, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const subjects = [
  { name: "Math", icon: "📐", progress: 65, color: "#7C3AED", bg: "bg-primary/10" },
  { name: "Science", icon: "🔬", progress: 40, color: "#22C55E", bg: "bg-green-100" },
  { name: "English", icon: "📖", progress: 80, color: "#3B82F6", bg: "bg-blue-100" },
  { name: "Arabic", icon: "🕌", progress: 55, color: "#F59E0B", bg: "bg-amber-100" },
  { name: "History", icon: "🏛️", progress: 30, color: "#EF4444", bg: "bg-red-100" },
];

const weeklyData = [35, 55, 45, 70, 60, 85, 50];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const weakTopics = [
  { topic: "Fractions", subject: "Math", score: 42 },
  { topic: "Algebra", subject: "Math", score: 48 },
  { topic: "Cell Biology", subject: "Science", score: 55 },
];

const badges = [
  { icon: "🔥", label: "Hot Streak", earned: true },
  { icon: "⭐", label: "Star Learner", earned: true },
  { icon: "🧠", label: "Deep Thinker", earned: true },
  { icon: "🏆", label: "Top Student", earned: false },
];

export default function Dashboard() {
  return (
    <Layout 
      title="Dashboard" 
      subtitle="Your personalized learning analytics"
      extraHeader={
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-50 border border-orange-100 shadow-sm cursor-default hover:scale-105 transition-transform">
          <Flame className="w-5 h-5 text-orange-500 fill-orange-500/20" />
          <span className="text-sm font-bold text-orange-600">12-day streak!</span>
        </div>
      }
    >
      <div className="space-y-6 max-w-7xl mx-auto pb-12">
        {/* Top Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "Total XP", value: "2,840", icon: Zap, color: "text-primary", bg: "bg-primary/10", sub: "+120 today", ring: "ring-primary/20" },
            { label: "Study Streak", value: "12 Days", icon: Flame, color: "text-orange-500", bg: "bg-orange-100", sub: "Personal best!", ring: "ring-orange-500/20" },
            { label: "Hours This Week", value: "8h", icon: Clock, color: "text-blue-500", bg: "bg-blue-100", sub: "+2h vs last week", ring: "ring-blue-500/20" },
            { label: "Topics Mastered", value: "23", icon: Award, color: "text-green-500", bg: "bg-green-100", sub: "+3 this week", ring: "ring-green-500/20" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                key={stat.label} 
                className="bg-card rounded-[2rem] p-6 shadow-sm border border-border/60 hover:shadow-lg transition-all group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center ring-4 ring-transparent group-hover:ring-offset-2 transition-all", stat.bg, stat.ring)}>
                    <Icon className={cn("w-6 h-6", stat.color)} />
                  </div>
                  <div className="p-2 bg-green-50 rounded-lg">
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  </div>
                </div>
                <p className="text-3xl font-display font-extrabold text-foreground tracking-tight">{stat.value}</p>
                <p className="text-sm font-bold text-muted-foreground mt-1 uppercase tracking-wider">{stat.label}</p>
                <p className={cn("text-xs font-bold mt-3 bg-muted w-fit px-2 py-1 rounded-md", stat.color)}>{stat.sub}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Progress by Subject */}
          <div className="lg:col-span-2 bg-card rounded-[2rem] p-8 shadow-sm border border-border/60">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xl font-display font-bold text-foreground">Study Progress by Subject</h2>
                <p className="text-sm text-muted-foreground font-medium mt-1">Your mastery level across curriculum</p>
              </div>
              <button className="text-sm font-bold text-primary hover:underline flex items-center gap-1">View Details <ChevronRight className="w-4 h-4" /></button>
            </div>
            
            <div className="space-y-6">
              {subjects.map((subj, i) => (
                <div key={subj.name} className="group">
                  <div className="flex items-center gap-4 mb-3">
                    <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-sm bg-background border border-border/50")}>
                      {subj.icon}
                    </div>
                    <span className="text-base font-bold text-foreground flex-1">{subj.name}</span>
                    <span className="text-base font-bold font-mono" style={{ color: subj.color }}>{subj.progress}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-muted overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${subj.progress}%` }}
                      transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                      className="h-full rounded-full relative" 
                      style={{ background: subj.color }} 
                    >
                      <div className="absolute inset-0 bg-white/20 w-full h-full" style={{ maskImage: "linear-gradient(90deg, transparent, black)"}} />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Time Chart */}
          <div className="bg-card rounded-[2rem] p-8 shadow-sm border border-border/60 flex flex-col">
            <h2 className="text-xl font-display font-bold text-foreground mb-1">Weekly Time</h2>
            <p className="text-sm text-muted-foreground font-medium mb-8">Hours spent learning</p>
            
            <div className="flex-1 flex items-end gap-2 sm:gap-3 h-48 mb-4 relative">
              {/* Chart grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
                <div className="border-t border-foreground w-full" />
                <div className="border-t border-foreground w-full" />
                <div className="border-t border-foreground w-full" />
                <div className="border-t border-foreground w-full" />
              </div>
              
              {weeklyData.map((val, i) => {
                const isToday = i === 5;
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group z-10">
                    <div className="relative w-full h-full flex items-end justify-center">
                      {isToday && (
                        <div className="absolute -top-8 bg-foreground text-background text-xs font-bold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                          {val} mins
                        </div>
                      )}
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${(val / 85) * 100}%` }}
                        transition={{ duration: 0.8, delay: i * 0.05, type: "spring", bounce: 0.4 }}
                        className={cn(
                          "w-full rounded-t-xl min-h-[8px] transition-all hover:brightness-110 relative overflow-hidden",
                          isToday ? "bg-gradient-to-t from-primary to-secondary shadow-[0_0_15px_rgba(124,58,237,0.3)]" : "bg-primary/10 group-hover:bg-primary/20"
                        )}
                      >
                         {isToday && <div className="absolute inset-0 bg-white/20 blur-sm w-1/2 translate-x-1/2" />}
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="flex items-end gap-2 sm:gap-3 border-t border-border pt-3">
              {days.map((d, i) => (
                <div key={i} className="flex-1 text-center">
                  <span className={cn("text-xs font-bold uppercase tracking-wider", i === 5 ? "text-primary" : "text-muted-foreground")}>{d}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 rounded-xl bg-accent/50 border border-primary/10 flex items-center justify-between">
              <span className="text-sm font-bold text-muted-foreground">Total this week</span>
              <span className="text-lg font-display font-bold text-primary">8h 00m</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Weak Topics */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card rounded-[2rem] p-8 shadow-sm border border-border/60">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-display font-bold text-foreground flex items-center gap-2">
                  <AlertCircle className="w-6 h-6 text-red-500" /> Needs Attention
                </h2>
                <span className="text-xs px-3 py-1.5 rounded-full bg-red-50 text-red-600 font-bold border border-red-100 uppercase tracking-wider">Priority</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {weakTopics.map((area) => (
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    key={area.topic} 
                    className="p-5 rounded-2xl border border-red-100 bg-red-50/50 hover:bg-red-50 transition-colors group cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-base font-bold text-foreground">{area.topic}</p>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mt-1">{area.subject}</p>
                      </div>
                      <span className="text-xl font-display font-bold text-red-500">{area.score}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-red-100 overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${area.score}%` }} transition={{ duration: 1 }} className="h-full rounded-full bg-red-500" />
                    </div>
                    <button className="mt-4 text-xs font-bold text-red-600 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      Review Topic <ChevronRight className="w-3 h-3" />
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* AI Recommendation */}
            <motion.div 
              whileHover={{ y: -2 }}
              className="rounded-[2rem] p-8 shadow-lg shadow-primary/5 border-2 border-primary/20 bg-gradient-to-br from-accent to-background relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
              <div className="flex flex-col sm:flex-row items-start gap-6 relative z-10">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/30 ring-4 ring-white">
                  <img src={`${import.meta.env.BASE_URL}images/aplus-logo.png`} alt="AI" className="w-10 h-10 object-contain drop-shadow-md filter brightness-0 invert" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-primary uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Zap className="w-4 h-4" /> AI Study Recommendation
                  </p>
                  <p className="text-lg text-foreground font-medium leading-relaxed mb-4">
                    Based on your weak topics, you should review <strong className="text-primary bg-primary/10 px-2 py-0.5 rounded-md">Fractions Lesson 3</strong>. You're close to mastery — just 2-3 more focused sessions should do it!
                  </p>
                  <button className="px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                    <BookOpen className="w-5 h-5 fill-white/20" /> Start Recommended Review
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="space-y-6">
            {/* Level Card */}
            <div className="rounded-[2rem] p-8 text-center bg-gradient-to-br from-[#0F0A1F] to-[#2d1b69] shadow-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.3),transparent_70%)] pointer-events-none" />
              
              <div className="flex items-center justify-center gap-3 mb-4 relative z-10">
                <div className="p-2 bg-amber-500/20 rounded-xl backdrop-blur-sm border border-amber-500/30">
                  <Star className="w-8 h-8 text-amber-400 fill-amber-400" />
                </div>
                <span className="text-3xl font-display font-bold text-white tracking-tight">Level 14</span>
              </div>
              
              <p className="text-sm font-bold text-primary-foreground/70 uppercase tracking-wider relative z-10">Expert Learner • 2,840 XP</p>
              
              <div className="h-3 rounded-full mt-6 bg-black/40 border border-white/10 overflow-hidden relative z-10">
                <motion.div 
                  initial={{ width: 0 }} animate={{ width: "68%" }} transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-primary to-secondary relative" 
                >
                  <div className="absolute inset-0 bg-white/20 w-full h-full opacity-0 group-hover:opacity-100 transition-opacity" style={{ maskImage: "linear-gradient(90deg, transparent, black)"}} />
                </motion.div>
              </div>
              <p className="text-xs font-bold text-primary-foreground/50 mt-3 uppercase tracking-wider relative z-10">160 XP to Level 15</p>
            </div>

            {/* Achievements */}
            <div className="bg-card rounded-[2rem] p-8 shadow-sm border border-border/60">
              <h2 className="text-xl font-display font-bold text-foreground mb-6">Achievements</h2>
              <div className="grid grid-cols-2 gap-4">
                {badges.map((badge) => (
                  <motion.div 
                    whileHover={{ scale: badge.earned ? 1.05 : 1 }}
                    key={badge.label} 
                    className={cn(
                      "flex flex-col items-center justify-center gap-3 p-4 rounded-2xl border transition-all cursor-default text-center",
                      badge.earned ? "border-border shadow-sm bg-background hover:border-primary/30" : "border-border/50 bg-muted/30 opacity-60 grayscale"
                    )}
                  >
                    <div className="text-4xl drop-shadow-md">{badge.icon}</div>
                    <p className="text-xs font-bold text-foreground leading-tight uppercase tracking-wider">{badge.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
