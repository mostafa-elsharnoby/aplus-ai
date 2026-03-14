import { useState } from "react";
import { Layout } from "@/components/Layout";
import { User, Bell, BookOpen, Link2, Shield, ChevronRight, Globe, Moon, Sun } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Profile() {
  const [notifications, setNotifications] = useState<Record<string, boolean>>({
    "Study Reminders": true,
    "Quiz Results": true,
    "Community Replies": true,
    "AI Recommendations": true,
    "Leaderboard Updates": false,
    "Parent Updates": false,
  });

  const toggleNotification = (label: string) => {
    setNotifications(prev => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <Layout title="Profile" subtitle="Manage your account and preferences">
      <div className="max-w-4xl mx-auto pb-12 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl lg:rounded-[2rem] p-5 lg:p-8 shadow-sm border border-border/60"
        >
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-8">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl flex items-center justify-center text-2xl sm:text-3xl font-bold text-white bg-gradient-to-br from-primary to-secondary shadow-xl shadow-primary/20 ring-4 ring-background shrink-0">
              AH
            </div>
            <div className="flex-1 min-w-0 text-center sm:text-left">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">Ahmed Hassan</h2>
              <p className="text-sm text-muted-foreground font-medium mt-1">Student Account • Member since Sep 2024</p>
              <div className="flex items-center gap-2 mt-3 flex-wrap justify-center sm:justify-start">
                <span className="text-xs px-3 py-1.5 rounded-full font-bold bg-accent text-primary border border-primary/20">Grade 8</span>
                <span className="text-xs px-3 py-1.5 rounded-full font-bold bg-green-50 text-green-600 border border-green-100">Level 14</span>
                <span className="text-xs px-3 py-1.5 rounded-full font-bold bg-amber-50 text-amber-600 border border-amber-100">2,840 XP</span>
              </div>
            </div>
            <button className="px-5 py-2.5 rounded-xl text-sm font-bold bg-accent text-primary hover:bg-primary/20 transition-colors border border-primary/20 shrink-0">
              Edit Photo
            </button>
          </div>

          <h3 className="text-sm font-bold text-foreground mb-4 uppercase tracking-wider">Student Information</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: "Full Name", value: "Ahmed Hassan" },
              { label: "Email", value: "ahmed.h@school.edu" },
              { label: "Grade", value: "Grade 8" },
              { label: "School System", value: "International Curriculum" },
              { label: "Date of Birth", value: "March 15, 2012" },
              { label: "Language", value: "English / Arabic" },
            ].map((field) => (
              <div key={field.label} className="p-4 rounded-xl bg-muted/30 border border-border/50">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">{field.label}</p>
                <p className="text-sm font-bold text-foreground">{field.value}</p>
              </div>
            ))}
          </div>
          <button className="mt-6 px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center gap-2">
            <User className="w-4 h-4" /> Edit Profile
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-[2rem] p-8 shadow-sm border border-border/60"
        >
          <h3 className="text-sm font-bold text-foreground mb-6 uppercase tracking-wider">Learning Preferences</h3>
          <div className="space-y-3">
            {[
              { label: "Preferred Learning Style", value: "Visual + Interactive", icon: "🎨" },
              { label: "Difficulty Level", value: "Adaptive (currently Medium)", icon: "📊" },
              { label: "Study Reminders", value: "Daily at 4:00 PM", icon: "⏰" },
              { label: "AI Voice", value: "Friendly Teacher", icon: "🗣️" },
            ].map((pref) => (
              <motion.div
                whileHover={{ x: 4 }}
                key={pref.label}
                className="flex items-center gap-4 p-5 rounded-2xl border border-border/60 hover:bg-muted/30 cursor-pointer transition-all group"
              >
                <span className="text-2xl">{pref.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-foreground">{pref.label}</p>
                  <p className="text-xs text-muted-foreground font-medium">{pref.value}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </motion.div>
            ))}
          </div>

          <div className="mt-6 p-5 rounded-2xl bg-muted/30 border border-border/50">
            <h4 className="text-xs font-bold text-muted-foreground mb-4 uppercase tracking-wider">Enrolled Subjects</h4>
            <div className="flex flex-wrap gap-2">
              {[
                { name: "Math", icon: "📐", active: true },
                { name: "Science", icon: "🔬", active: true },
                { name: "English", icon: "📖", active: true },
                { name: "Arabic", icon: "🕌", active: true },
                { name: "History", icon: "🏛️", active: true },
                { name: "Geography", icon: "🌍", active: false },
                { name: "Art", icon: "🎨", active: false },
              ].map((s) => (
                <div
                  key={s.name}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer",
                    s.active
                      ? "bg-accent text-primary border border-primary/20 hover:bg-primary/20"
                      : "bg-muted/50 text-muted-foreground border border-border/50 hover:border-border"
                  )}
                >
                  <span>{s.icon}</span>
                  <span>{s.name}</span>
                </div>
              ))}
            </div>
            <button className="mt-4 text-xs font-bold text-primary flex items-center gap-1 hover:underline">
              <BookOpen className="w-3.5 h-3.5" /> Update Subjects
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-[2rem] p-8 shadow-lg shadow-primary/5 border-2 border-primary/20"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-accent rounded-xl">
              <Link2 className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">Parent Connection</h3>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-5 p-5 rounded-2xl bg-accent border border-primary/10">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-lg font-bold text-white bg-gradient-to-br from-primary to-secondary shadow-lg ring-4 ring-background shrink-0">
                MH
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-bold text-foreground">Mohammed Hassan</p>
                <p className="text-xs text-muted-foreground font-medium">Parent Account • Connected since Sep 2024</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span className="text-xs font-bold text-green-600">Verified & Active</span>
                </div>
              </div>
            </div>
            <div className="flex gap-2 shrink-0 self-end sm:self-center">
              <button className="px-4 py-2.5 rounded-xl text-sm font-bold text-primary bg-card border border-primary/20 hover:bg-primary/10 transition-colors">
                Manage
              </button>
              <button className="px-4 py-2.5 rounded-xl text-sm font-bold text-red-500 bg-red-50 border border-red-100 hover:bg-red-100 transition-colors">
                Unlink
              </button>
            </div>
          </div>

          <p className="text-xs text-muted-foreground mt-4 font-medium leading-relaxed">
            Your parent can view your study progress, quiz scores, and learning recommendations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-card rounded-[2rem] p-8 shadow-sm border border-border/60"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-accent rounded-xl">
              <Bell className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">Notifications</h3>
          </div>
          <div className="space-y-2">
            {[
              { label: "Study Reminders", desc: "Daily reminder to study" },
              { label: "Quiz Results", desc: "Notify when quiz is graded" },
              { label: "Community Replies", desc: "When someone answers your question" },
              { label: "AI Recommendations", desc: "Suggested lessons from AI tutor" },
              { label: "Leaderboard Updates", desc: "Ranking changes" },
              { label: "Parent Updates", desc: "When parent views progress" },
            ].map((notif) => {
              const isOn = notifications[notif.label];
              return (
                <div
                  key={notif.label}
                  className="flex items-center justify-between p-4 rounded-xl hover:bg-muted/30 transition-colors cursor-pointer"
                  onClick={() => toggleNotification(notif.label)}
                >
                  <div>
                    <p className="text-sm font-bold text-foreground">{notif.label}</p>
                    <p className="text-xs text-muted-foreground font-medium">{notif.desc}</p>
                  </div>
                  <div
                    className={cn(
                      "w-12 h-7 rounded-full flex items-center px-1 transition-all duration-300 cursor-pointer shadow-inner",
                      isOn ? "bg-primary justify-end" : "bg-muted justify-start"
                    )}
                  >
                    <motion.div
                      layout
                      transition={{ type: "spring", stiffness: 700, damping: 30 }}
                      className="w-5 h-5 rounded-full bg-white shadow-md"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 pt-6 border-t border-border/50 space-y-3">
            <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-bold text-foreground">App Language</p>
                  <p className="text-xs text-muted-foreground font-medium">English</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/50 hover:bg-muted/50 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <Sun className="w-5 h-5 text-amber-500" />
                <div>
                  <p className="text-sm font-bold text-foreground">Theme</p>
                  <p className="text-xs text-muted-foreground font-medium">Light Mode</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted border border-border/50">
                <Sun className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-bold text-muted-foreground">/</span>
                <Moon className="w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
