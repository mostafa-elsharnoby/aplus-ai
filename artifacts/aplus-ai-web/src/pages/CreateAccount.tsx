import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  ArrowLeft, ArrowRight, GraduationCap, Users, Check,
  Calculator, Beaker, BookText, Globe, Monitor, Palette,
  BookOpen, MapPin, Mail, Lock, User, Eye, EyeOff, Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface SignupData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: string;
  grade: string;
  curriculum: string;
  subjects: string[];
  parentEmail: string;
}

interface StepProps {
  data: SignupData;
  setData: (d: SignupData) => void;
}

const TOTAL_STEPS = 5;

const stepLabels = ["Account", "Role", "Grade", "Curriculum", "Subjects"];

function ProgressBar({ step }: { step: number }) {
  return (
    <div className="w-full max-w-md mx-auto mb-8">
      <div className="flex items-center justify-between mb-3">
        {stepLabels.map((label, i) => (
          <div key={label} className="flex flex-col items-center">
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all",
              i < step ? "bg-primary text-white" : i === step ? "bg-primary text-white ring-4 ring-primary/20" : "bg-muted text-muted-foreground"
            )}>
              {i < step ? <Check className="w-4 h-4" /> : i + 1}
            </div>
            <span className={cn(
              "text-[10px] mt-1.5 font-medium hidden sm:block",
              i <= step ? "text-primary" : "text-muted-foreground"
            )}>{label}</span>
          </div>
        ))}
      </div>
      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
          initial={false}
          animate={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? 200 : -200, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? -200 : 200, opacity: 0 }),
};

function StepAccountDetails({ data, setData }: StepProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="space-y-5">
      <div className="text-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold mb-2">Create Your Account</h2>
        <p className="text-muted-foreground">Start your AI learning journey today</p>
      </div>

      <button className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl border-2 border-border hover:border-primary/30 hover:bg-muted/30 transition-all font-medium text-sm">
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
        Continue with Google
      </button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
        <div className="relative flex justify-center"><span className="bg-background px-4 text-xs text-muted-foreground font-medium">or sign up with email</span></div>
      </div>

      <div className="space-y-3">
        <div className="relative">
          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Full Name"
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
            className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-sm transition-all bg-background"
          />
        </div>
        <div className="relative">
          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="email"
            placeholder="Email Address"
            value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })}
            className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-sm transition-all bg-background"
          />
        </div>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={data.password}
            onChange={(e) => setData({ ...data, password: e.target.value })}
            className="w-full pl-10 pr-10 py-3 rounded-xl border-2 border-border focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-sm transition-all bg-background"
          />
          <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        <div className="relative">
          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Confirm Password"
            value={data.confirmPassword}
            onChange={(e) => setData({ ...data, confirmPassword: e.target.value })}
            className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-border focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-sm transition-all bg-background"
          />
        </div>
      </div>

      <p className="text-xs text-muted-foreground text-center">
        Already have an account? <Link href="/" className="text-primary font-semibold hover:underline">Sign in</Link>
      </p>
    </div>
  );
}

function StepSelectRole({ data, setData }: StepProps) {
  const roles = [
    { value: "student", icon: GraduationCap, title: "I'm a Student", desc: "I want to learn with AI-powered lessons and tutoring.", gradient: "from-primary to-secondary" },
    { value: "parent", icon: Users, title: "I'm a Parent", desc: "I want to manage my child's learning and track progress.", gradient: "from-blue-500 to-cyan-500" },
  ];

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold mb-2">Who are you?</h2>
        <p className="text-muted-foreground">Help us personalize your experience</p>
      </div>
      <div className="grid gap-4 max-w-sm mx-auto">
        {roles.map((role) => {
          const Icon = role.icon;
          const selected = data.role === role.value;
          return (
            <button
              key={role.value}
              onClick={() => setData({ ...data, role: role.value })}
              className={cn(
                "relative p-6 rounded-2xl border-2 text-left transition-all hover:shadow-lg",
                selected ? "border-primary bg-primary/5 shadow-md" : "border-border hover:border-primary/30"
              )}
            >
              {selected && (
                <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 text-white" />
                </div>
              )}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${role.gradient} flex items-center justify-center shadow-lg mb-4`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-display font-bold text-lg mb-1">{role.title}</h3>
              <p className="text-sm text-muted-foreground">{role.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepChooseGrade({ data, setData }: StepProps) {
  const grades = [
    "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6",
    "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12",
    "University",
  ];

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold mb-2">
          {data.role === "parent" ? "What grade is your child in?" : "What grade are you in?"}
        </h2>
        <p className="text-muted-foreground">We'll personalize lessons for the right level</p>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 max-w-md mx-auto">
        {grades.map((grade) => {
          const selected = data.grade === grade;
          return (
            <button
              key={grade}
              onClick={() => setData({ ...data, grade })}
              className={cn(
                "py-3 px-2 rounded-xl border-2 text-sm font-bold transition-all hover:shadow-md",
                selected
                  ? "border-primary bg-primary text-white shadow-md shadow-primary/20"
                  : "border-border hover:border-primary/30 text-foreground"
              )}
            >
              {grade}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepChooseCurriculum({ data, setData }: StepProps) {
  const curricula = [
    { value: "uk", flag: "🇬🇧", title: "UK Curriculum", desc: "GCSE, A-Levels, Key Stages" },
    { value: "us", flag: "🇺🇸", title: "US Common Core", desc: "K-12 US Standards" },
    { value: "international", flag: "🌍", title: "International (IB)", desc: "IB Diploma, MYP" },
    { value: "arabic", flag: "🇸🇦", title: "Arabic National", desc: "Ministry of Education Standards" },
  ];

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold mb-2">Choose Your Curriculum</h2>
        <p className="text-muted-foreground">Select the curriculum that matches your school</p>
      </div>
      <div className="grid gap-3 max-w-sm mx-auto">
        {curricula.map((cur) => {
          const selected = data.curriculum === cur.value;
          return (
            <button
              key={cur.value}
              onClick={() => setData({ ...data, curriculum: cur.value })}
              className={cn(
                "flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all hover:shadow-md",
                selected ? "border-primary bg-primary/5 shadow-md" : "border-border hover:border-primary/30"
              )}
            >
              <span className="text-3xl">{cur.flag}</span>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm">{cur.title}</h3>
                <p className="text-xs text-muted-foreground">{cur.desc}</p>
              </div>
              {selected && (
                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-white" />
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function StepSelectSubjects({ data, setData }: StepProps) {
  const subjects = [
    { value: "math", icon: Calculator, label: "Math", color: "from-amber-400 to-orange-500" },
    { value: "science", icon: Beaker, label: "Science", color: "from-emerald-400 to-teal-500" },
    { value: "english", icon: BookText, label: "English", color: "from-blue-400 to-indigo-500" },
    { value: "arabic", icon: Globe, label: "Arabic", color: "from-rose-400 to-pink-500" },
    { value: "history", icon: BookOpen, label: "History", color: "from-violet-400 to-purple-500" },
    { value: "geography", icon: MapPin, label: "Geography", color: "from-teal-400 to-cyan-500" },
    { value: "cs", icon: Monitor, label: "Computer Science", color: "from-slate-400 to-slate-600" },
    { value: "art", icon: Palette, label: "Art", color: "from-pink-400 to-rose-500" },
  ];

  const toggleSubject = (val: string) => {
    const current = data.subjects;
    setData({
      ...data,
      subjects: current.includes(val) ? current.filter((s) => s !== val) : [...current, val],
    });
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold mb-2">Pick Your Subjects</h2>
        <p className="text-muted-foreground">Select all the subjects you want to learn</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto mb-8">
        {subjects.map((subj) => {
          const Icon = subj.icon;
          const selected = data.subjects.includes(subj.value);
          return (
            <button
              key={subj.value}
              onClick={() => toggleSubject(subj.value)}
              className={cn(
                "flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all hover:shadow-md",
                selected ? "border-primary bg-primary/5 shadow-md" : "border-border hover:border-primary/30"
              )}
            >
              <div className={cn(
                "w-11 h-11 rounded-xl flex items-center justify-center transition-all",
                selected ? `bg-gradient-to-br ${subj.color} shadow-md` : "bg-muted"
              )}>
                <Icon className={cn("w-5 h-5", selected ? "text-white" : "text-muted-foreground")} />
              </div>
              <span className="text-xs font-bold">{subj.label}</span>
              {selected && (
                <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {data.role === "student" && (
        <div className="max-w-sm mx-auto bg-muted/30 rounded-2xl p-5 border border-border/40">
          <h3 className="font-bold text-sm mb-1">Connect a Parent (Optional)</h3>
          <p className="text-xs text-muted-foreground mb-3">Send an invite so a parent can track your progress</p>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="email"
              placeholder="Parent's email address"
              value={data.parentEmail}
              onChange={(e) => setData({ ...data, parentEmail: e.target.value })}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-border focus:border-primary outline-none text-sm transition-all bg-background"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default function CreateAccount() {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    grade: "",
    curriculum: "",
    subjects: [] as string[],
    parentEmail: "",
  });

  const canContinue = () => {
    switch (step) {
      case 0: return data.name && data.email && data.password && data.confirmPassword;
      case 1: return !!data.role;
      case 2: return !!data.grade;
      case 3: return !!data.curriculum;
      case 4: return data.subjects.length > 0;
      default: return false;
    }
  };

  const goNext = () => {
    if (step < TOTAL_STEPS - 1) {
      setDirection(1);
      setStep(step + 1);
    } else {
      setLocation("/");
    }
  };

  const goBack = () => {
    if (step > 0) {
      setDirection(-1);
      setStep(step - 1);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0: return <StepAccountDetails data={data} setData={setData} />;
      case 1: return <StepSelectRole data={data} setData={setData} />;
      case 2: return <StepChooseGrade data={data} setData={setData} />;
      case 3: return <StepChooseCurriculum data={data} setData={setData} />;
      case 4: return <StepSelectSubjects data={data} setData={setData} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex flex-col">
      <header className="flex items-center justify-between px-4 sm:px-6 py-4 shrink-0">
        <Link href="/landing" className="flex items-center gap-2">
          <img src={`${import.meta.env.BASE_URL}images/aplus-logo.png`} alt="A+ AI" className="h-9 w-auto object-contain" />
        </Link>
        <Link href="/" className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors">
          Sign In
        </Link>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-6">
        <div className="w-full max-w-lg">
          <ProgressBar step={step} />

          <div className="bg-white rounded-3xl shadow-xl shadow-primary/5 border border-border/40 p-6 sm:p-8 overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={step}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                {renderStep()}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between mt-6">
            <button
              onClick={goBack}
              disabled={step === 0}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all",
                step === 0 ? "opacity-0 pointer-events-none" : "text-muted-foreground hover:text-foreground hover:bg-white"
              )}
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            <button
              onClick={goNext}
              disabled={!canContinue()}
              className={cn(
                "flex items-center gap-2 px-7 py-3 rounded-xl font-bold text-sm transition-all shadow-lg",
                canContinue()
                  ? "bg-gradient-to-r from-primary to-secondary text-white hover:shadow-xl hover:scale-105 shadow-primary/25"
                  : "bg-muted text-muted-foreground cursor-not-allowed shadow-none"
              )}
            >
              {step === TOTAL_STEPS - 1 ? (
                <>
                  <Sparkles className="w-4 h-4" />
                  Let's Start Learning
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
