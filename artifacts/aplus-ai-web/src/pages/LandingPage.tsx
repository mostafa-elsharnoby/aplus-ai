import { Link } from "wouter";
import { 
  BookOpen, Brain, HelpCircle, BarChart3, Users, Shield, 
  ChevronRight, Play, Star, Check, Sparkles, GraduationCap,
  Beaker, Globe, Calculator, BookText, Palette, Monitor,
  ArrowRight, Zap, Clock, Trophy, MessageSquare
} from "lucide-react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/landing" className="flex items-center gap-2">
          <img src={`${import.meta.env.BASE_URL}images/aplus-logo.png`} alt="A+ AI" className="h-10 w-auto object-contain" />
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</a>
          <a href="#subjects" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Subjects</a>
          <a href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/" className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
            Sign In
          </Link>
          <Link href="/signup" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white text-sm font-bold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-105 transition-all">
            Get Started
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-secondary/5 to-blue-50">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-blue-400/10 to-primary/10 blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              AI-Powered Learning Platform
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-foreground leading-[1.1] mb-6">
              Your Personal
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"> AI Tutor </span>
              for Every Subject
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg sm:text-xl text-muted-foreground max-w-lg mb-8 leading-relaxed">
              Learn smarter with an AI tutor that adapts to your pace. Interactive lessons, instant help, and progress tracking for students aged 10-18.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link href="/signup" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-base shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:scale-105 transition-all">
                Start Learning Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-white text-foreground font-bold text-base shadow-lg border border-border/60 hover:shadow-xl hover:scale-105 transition-all">
                <Play className="w-5 h-5 text-primary fill-primary/20" />
                Watch Demo
              </button>
            </motion.div>
            <motion.div variants={fadeUp} className="flex items-center gap-6 mt-10 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["bg-violet-400","bg-blue-400","bg-emerald-400","bg-amber-400"].map((c, i) => (
                    <div key={i} className={`w-7 h-7 rounded-full ${c} border-2 border-white`} />
                  ))}
                </div>
                <span className="font-semibold">10k+ students</span>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                <span className="font-semibold ml-1">4.9/5</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative bg-white rounded-3xl shadow-2xl shadow-primary/10 border border-border/40 p-6 mx-auto max-w-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-bold text-sm">AI Tutor</p>
                  <p className="text-xs text-muted-foreground">Online now</p>
                </div>
                <div className="ml-auto w-2.5 h-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20" />
              </div>
              <div className="space-y-3">
                <div className="bg-primary/5 rounded-2xl rounded-tl-md p-3.5">
                  <p className="text-sm">Hi! I'm your AI tutor. Ready to learn fractions today? Let's start with something fun! 🎯</p>
                </div>
                <div className="bg-muted/50 rounded-2xl rounded-tr-md p-3.5 ml-8">
                  <p className="text-sm">Yes! Can you explain how to add fractions with different denominators?</p>
                </div>
                <div className="bg-primary/5 rounded-2xl rounded-tl-md p-3.5">
                  <p className="text-sm">Great question! Think of it like pizza slices. If one pizza is cut into 4 pieces and another into 6...</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 bg-muted/30 rounded-xl p-2.5">
                <div className="flex-1 text-sm text-muted-foreground px-2">Ask me anything...</div>
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-400 rounded-2xl flex items-center justify-center shadow-lg rotate-12">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg -rotate-6">
              <Zap className="w-7 h-7 text-white" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    { num: "01", title: "Create Your Account", desc: "Sign up in seconds. Tell us your grade, subjects, and learning goals.", icon: GraduationCap, color: "from-primary to-secondary" },
    { num: "02", title: "Choose Your Subjects", desc: "Pick from Math, Science, English, Arabic, and more. We personalize your path.", icon: BookOpen, color: "from-blue-500 to-cyan-500" },
    { num: "03", title: "Learn with AI Tutor", desc: "Get instant help, interactive lessons, and real-time feedback from your AI tutor.", icon: Brain, color: "from-emerald-500 to-teal-500" },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="text-center mb-16">
          <motion.p variants={fadeUp} className="text-sm font-bold text-primary uppercase tracking-wider mb-3">How It Works</motion.p>
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-display font-extrabold text-foreground mb-4">Start Learning in 3 Easy Steps</motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">From signup to your first lesson, it takes less than 2 minutes.</motion.p>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer} className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <motion.div key={step.num} variants={fadeUp} className="relative bg-gradient-to-b from-muted/30 to-white rounded-3xl p-8 border border-border/40 hover:shadow-xl hover:-translate-y-1 transition-all group">
                <div className="text-6xl font-display font-black text-muted/30 absolute top-4 right-6">{step.num}</div>
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg mb-5`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    { icon: Brain, title: "Personalized AI Tutor", desc: "An AI that adapts to your learning style and pace, available 24/7.", color: "bg-primary/10 text-primary" },
    { icon: Play, title: "Live Lessons", desc: "Engaging video lessons with AI avatars that explain concepts clearly.", color: "bg-blue-50 text-blue-600" },
    { icon: HelpCircle, title: "Question Bank", desc: "Thousands of practice questions with step-by-step AI explanations.", color: "bg-amber-50 text-amber-600" },
    { icon: BarChart3, title: "Progress Tracking", desc: "Real-time analytics showing strengths, weaknesses, and improvement.", color: "bg-emerald-50 text-emerald-600" },
    { icon: BookOpen, title: "Multi-Subject", desc: "Math, Science, English, Arabic, History, and more — all in one place.", color: "bg-rose-50 text-rose-600" },
    { icon: Shield, title: "Parent Dashboard", desc: "Parents can monitor progress, set goals, and stay involved.", color: "bg-violet-50 text-violet-600" },
  ];

  return (
    <section id="features" className="py-20 lg:py-28 bg-gradient-to-b from-white to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="text-center mb-16">
          <motion.p variants={fadeUp} className="text-sm font-bold text-primary uppercase tracking-wider mb-3">Features</motion.p>
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-display font-extrabold text-foreground mb-4">Everything You Need to Excel</motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">A complete learning platform powered by AI, designed for students aged 10-18.</motion.p>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <motion.div key={feat.title} variants={fadeUp} className="bg-white rounded-2xl p-6 border border-border/40 hover:shadow-lg hover:-translate-y-1 transition-all">
                <div className={`w-12 h-12 rounded-xl ${feat.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-display font-bold mb-2">{feat.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feat.desc}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function AITutorDemoSection() {
  const messages = [
    { role: "tutor", text: "Let's practice multiplying fractions! What's 2/3 × 3/4?" },
    { role: "student", text: "I think I multiply the tops and bottoms... so 6/12?" },
    { role: "tutor", text: "Exactly right! 2×3 = 6 and 3×4 = 12. Now, can we simplify 6/12? Think about what number divides into both 6 and 12." },
    { role: "student", text: "6 goes into both! So it's 1/2?" },
    { role: "tutor", text: "Perfect! 🎉 6/12 = 1/2. You're getting great at this! Ready for a harder one?" },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeUp}>
            <p className="text-sm font-bold text-primary uppercase tracking-wider mb-3">AI Tutor Demo</p>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-foreground mb-4">Like Having a Private Tutor, But Smarter</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">Our AI tutor explains concepts step-by-step, adapts to your level, and never gets frustrated. Ask any question, any time.</p>
            <div className="space-y-4">
              {[
                { icon: Clock, text: "Available 24/7 — learn whenever you want" },
                { icon: Sparkles, text: "Explains in ways you understand" },
                { icon: MessageSquare, text: "Ask unlimited questions" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  <p className="text-sm font-medium">{item.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div variants={fadeUp} className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-3xl p-6 border border-primary/10">
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-border/40">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-sm">A+ AI Tutor</p>
                <p className="text-xs text-emerald-600 font-medium">● Online</p>
              </div>
              <div className="ml-auto px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">Math</div>
            </div>
            <div className="space-y-3 max-h-[340px] overflow-y-auto no-scrollbar">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className={`${msg.role === "tutor" ? "bg-white rounded-2xl rounded-tl-md mr-8" : "bg-primary/10 rounded-2xl rounded-tr-md ml-8"} p-3.5 shadow-sm`}
                >
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function SubjectsSection() {
  const subjects = [
    { icon: Calculator, name: "Mathematics", grades: "Grade 1-12", color: "from-amber-400 to-orange-500", lessons: "200+" },
    { icon: Beaker, name: "Science", grades: "Grade 3-12", color: "from-emerald-400 to-teal-500", lessons: "150+" },
    { icon: BookText, name: "English", grades: "Grade 1-12", color: "from-blue-400 to-indigo-500", lessons: "180+" },
    { icon: Globe, name: "Arabic", grades: "Grade 1-12", color: "from-rose-400 to-pink-500", lessons: "120+" },
    { icon: GraduationCap, name: "History", grades: "Grade 5-12", color: "from-violet-400 to-purple-500", lessons: "100+" },
    { icon: Monitor, name: "Computer Science", grades: "Grade 7-12", color: "from-cyan-400 to-blue-500", lessons: "90+" },
    { icon: Palette, name: "Art & Design", grades: "Grade 1-12", color: "from-pink-400 to-rose-500", lessons: "80+" },
  ];

  return (
    <section id="subjects" className="py-20 lg:py-28 bg-gradient-to-b from-muted/20 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="text-center mb-12">
          <motion.p variants={fadeUp} className="text-sm font-bold text-primary uppercase tracking-wider mb-3">Subjects</motion.p>
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-display font-extrabold text-foreground mb-4">Learn Every Subject with AI</motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">From Math to Art, our AI tutors cover every subject your child needs.</motion.p>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer} className="flex gap-5 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory">
          {subjects.map((subj) => {
            const Icon = subj.icon;
            return (
              <motion.div key={subj.name} variants={fadeUp} className="shrink-0 w-[200px] snap-start bg-white rounded-2xl p-5 border border-border/40 hover:shadow-lg hover:-translate-y-1 transition-all group">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${subj.color} flex items-center justify-center shadow-md mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display font-bold text-sm mb-1">{subj.name}</h3>
                <p className="text-xs text-muted-foreground mb-2">{subj.grades}</p>
                <p className="text-xs font-semibold text-primary">{subj.lessons} lessons</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function ParentSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeUp} className="order-2 lg:order-1">
            <div className="bg-gradient-to-br from-violet-50 to-blue-50 rounded-3xl p-6 lg:p-8 border border-primary/10">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-6 h-6 text-primary" />
                <h3 className="font-display font-bold text-lg">Parent Dashboard</h3>
              </div>
              <div className="space-y-4">
                {[
                  { label: "Math Progress", value: 78, color: "bg-primary" },
                  { label: "Science Progress", value: 62, color: "bg-emerald-500" },
                  { label: "English Progress", value: 91, color: "bg-blue-500" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium">{item.label}</span>
                      <span className="font-bold">{item.value}%</span>
                    </div>
                    <div className="h-2.5 bg-white rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3 mt-6">
                {[
                  { label: "Hours Learned", value: "24.5" },
                  { label: "Quizzes Passed", value: "18" },
                  { label: "Current Streak", value: "12 days" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white rounded-xl p-3 text-center">
                    <p className="font-display font-bold text-lg text-primary">{stat.value}</p>
                    <p className="text-[10px] text-muted-foreground font-medium mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
          <motion.div variants={fadeUp} className="order-1 lg:order-2">
            <p className="text-sm font-bold text-primary uppercase tracking-wider mb-3">For Parents</p>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-foreground mb-4">Stay Connected to Your Child's Learning</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">Monitor progress, set learning goals, and get weekly reports. Know exactly how your child is performing across every subject.</p>
            <div className="space-y-4">
              {[
                "Real-time progress tracking across all subjects",
                "Weekly email reports with detailed analytics",
                "Set daily learning goals and screen time limits",
                "Direct communication with AI tutor insights",
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <p className="text-sm font-medium">{text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function PricingSection() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      desc: "Get started with basic features",
      features: ["3 subjects included", "5 AI tutor questions/day", "Basic progress tracking", "Community access"],
      cta: "Start Free",
      popular: false,
      gradient: "",
    },
    {
      name: "Student",
      price: "$9.99",
      period: "/month",
      desc: "Full access for one student",
      features: ["All subjects unlocked", "Unlimited AI tutor", "Advanced analytics", "Live video lessons", "Practice quizzes", "Priority support"],
      cta: "Start 7-Day Free Trial",
      popular: true,
      gradient: "from-primary to-secondary",
    },
    {
      name: "Family",
      price: "$19.99",
      period: "/month",
      desc: "For families with multiple children",
      features: ["Everything in Student", "Up to 4 student accounts", "Parent dashboard", "Family progress reports", "Shared curriculum", "Dedicated support"],
      cta: "Start Family Trial",
      popular: false,
      gradient: "",
    },
  ];

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-gradient-to-b from-white to-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="text-center mb-16">
          <motion.p variants={fadeUp} className="text-sm font-bold text-primary uppercase tracking-wider mb-3">Pricing</motion.p>
          <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-display font-extrabold text-foreground mb-4">Simple, Transparent Pricing</motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-muted-foreground max-w-2xl mx-auto">Start free, upgrade when you're ready. Cancel anytime.</motion.p>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={staggerContainer} className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={fadeUp}
              className={`relative rounded-3xl p-7 border transition-all hover:shadow-xl ${
                plan.popular
                  ? "bg-gradient-to-br from-primary to-secondary text-white border-transparent shadow-xl shadow-primary/20 scale-105"
                  : "bg-white border-border/40 hover:-translate-y-1"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-amber-400 text-amber-900 text-xs font-bold shadow-lg">
                  Most Popular
                </div>
              )}
              <h3 className="text-lg font-display font-bold mb-1">{plan.name}</h3>
              <p className={`text-sm mb-4 ${plan.popular ? "text-white/80" : "text-muted-foreground"}`}>{plan.desc}</p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-display font-extrabold">{plan.price}</span>
                <span className={`text-sm ${plan.popular ? "text-white/70" : "text-muted-foreground"}`}>{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-sm">
                    <Check className={`w-4 h-4 shrink-0 ${plan.popular ? "text-white" : "text-primary"}`} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/signup"
                className={`block text-center py-3 rounded-xl font-bold text-sm transition-all ${
                  plan.popular
                    ? "bg-white text-primary hover:bg-white/90 shadow-lg"
                    : "bg-primary/10 text-primary hover:bg-primary/20"
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-primary via-secondary to-blue-500 rounded-3xl p-8 lg:p-16 text-center text-white overflow-hidden">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-white/10 blur-2xl" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-white/10 blur-2xl" />
          </div>
          <div className="relative z-10">
            <Sparkles className="w-10 h-10 mx-auto mb-4 text-white/80" />
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold mb-4">Start Learning Today</h2>
            <p className="text-lg text-white/80 max-w-xl mx-auto mb-8">Join thousands of students already learning smarter with AI. Your first 7 days are free.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full sm:flex-1 px-5 py-3.5 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 text-white placeholder:text-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-white/30"
              />
              <Link href="/signup" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-primary font-bold text-sm hover:bg-white/90 transition-colors shadow-lg whitespace-nowrap">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-white/70 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={`${import.meta.env.BASE_URL}images/aplus-logo.png`} alt="A+ AI" className="h-8 w-auto object-contain brightness-0 invert" />
            </div>
            <p className="text-sm leading-relaxed">AI-powered learning platform helping students aged 10-18 achieve their academic goals.</p>
          </div>
          <div>
            <h4 className="font-bold text-white text-sm mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#subjects" className="hover:text-white transition-colors">Subjects</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white text-sm mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-white transition-colors cursor-pointer">About Us</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Careers</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Contact</span></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white text-sm mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Cookie Policy</span></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} A+ AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <HowItWorksSection />
      <FeaturesSection />
      <AITutorDemoSection />
      <SubjectsSection />
      <ParentSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  );
}
