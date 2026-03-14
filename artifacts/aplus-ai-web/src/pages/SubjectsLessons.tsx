import { useState } from "react";
import { Layout } from "@/components/Layout";
import { BookOpen, Play, ChevronDown, Volume2, Bookmark, Clock, CheckCircle, ChevronRight, HelpCircle, Zap, MessageSquare, ArrowLeft, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

interface LessonItem {
  num: number;
  title: string;
  duration: string;
  done: boolean;
  current?: boolean;
}

interface SectionData {
  title: string;
  lessons: LessonItem[];
}

interface LessonContent {
  lessonTitle: string;
  transcript: string[];
  question: string;
  options: { id: string; text: string; correct: boolean }[];
  chapters: { t: string; time: string; done?: boolean; current?: boolean }[];
}

const subjects = [
  { name: "Math", icon: "📐", progress: 65, color: "#7C3AED", bg: "bg-[#7C3AED]/10", lessons: 24, sections: 6 },
  { name: "Science", icon: "🔬", progress: 40, color: "#22C55E", bg: "bg-[#22C55E]/10", lessons: 18, sections: 5 },
  { name: "English", icon: "📖", progress: 80, color: "#3B82F6", bg: "bg-[#3B82F6]/10", lessons: 30, sections: 8 },
  { name: "Arabic", icon: "🕌", progress: 55, color: "#F59E0B", bg: "bg-[#F59E0B]/10", lessons: 20, sections: 5 },
  { name: "History", icon: "🏛️", progress: 30, color: "#EF4444", bg: "bg-[#EF4444]/10", lessons: 15, sections: 4 },
];

const subjectSections: Record<string, SectionData[]> = {
  Math: [
    { title: "Section 1: Fractions", lessons: [
      { num: 1, title: "Introduction to Fractions", duration: "12 min", done: true },
      { num: 2, title: "Adding & Subtracting Fractions", duration: "15 min", done: true },
      { num: 3, title: "Multiplying Fractions", duration: "18 min", done: false, current: true },
    ]},
    { title: "Section 2: Decimals", lessons: [
      { num: 4, title: "Decimal Place Values", duration: "10 min", done: false },
      { num: 5, title: "Converting Fractions to Decimals", duration: "14 min", done: false },
    ]},
  ],
  Science: [
    { title: "Section 1: Cell Biology", lessons: [
      { num: 1, title: "Parts of a Cell", duration: "14 min", done: true },
      { num: 2, title: "Cell Division", duration: "16 min", done: false, current: true },
    ]},
    { title: "Section 2: Photosynthesis", lessons: [
      { num: 3, title: "Light Reactions", duration: "20 min", done: false },
      { num: 4, title: "Calvin Cycle", duration: "18 min", done: false },
    ]},
  ],
  English: [
    { title: "Section 1: Grammar", lessons: [
      { num: 1, title: "Parts of Speech", duration: "10 min", done: true },
      { num: 2, title: "Sentence Structure", duration: "12 min", done: true },
      { num: 3, title: "Punctuation Rules", duration: "8 min", done: true, current: true },
    ]},
    { title: "Section 2: Writing", lessons: [
      { num: 4, title: "Essay Structure", duration: "15 min", done: false },
      { num: 5, title: "Persuasive Writing", duration: "18 min", done: false },
    ]},
  ],
  Arabic: [
    { title: "Section 1: Reading", lessons: [
      { num: 1, title: "Short Vowels (Harakat)", duration: "10 min", done: true },
      { num: 2, title: "Connected Letters", duration: "14 min", done: true, current: true },
    ]},
    { title: "Section 2: Grammar (Nahw)", lessons: [
      { num: 3, title: "Noun Types", duration: "16 min", done: false },
      { num: 4, title: "Verb Conjugation", duration: "20 min", done: false },
    ]},
  ],
  History: [
    { title: "Section 1: Ancient Civilizations", lessons: [
      { num: 1, title: "Mesopotamia", duration: "18 min", done: true, current: true },
      { num: 2, title: "Ancient Egypt", duration: "20 min", done: false },
    ]},
    { title: "Section 2: Islamic Golden Age", lessons: [
      { num: 3, title: "Rise of Islam", duration: "22 min", done: false },
      { num: 4, title: "Science & Culture", duration: "16 min", done: false },
    ]},
  ],
};

const subjectLessonContent: Record<string, LessonContent> = {
  Math: {
    lessonTitle: "Lesson 3: Multiplying Fractions",
    transcript: [
      "When we multiply fractions, we multiply the numerators together and the denominators together...",
      "For example, 3/4 × 2/5 = (3×2)/(4×5) = 6/20, which simplifies to 3/10.",
      "Let me show you why we don't need common denominators for multiplication...",
    ],
    question: "What is 3/4 × 1/4 ?",
    options: [
      { id: "A", text: "3/16", correct: true },
      { id: "B", text: "4/8", correct: false },
      { id: "C", text: "3/8", correct: false },
    ],
    chapters: [
      { t: "Introduction", time: "0:00", done: true },
      { t: "Basic Rules", time: "2:30", done: true },
      { t: "Examples", time: "6:15", current: true },
      { t: "Practice", time: "12:00" },
      { t: "Summary", time: "16:00" },
    ],
  },
  Science: {
    lessonTitle: "Lesson 2: Cell Division",
    transcript: [
      "Cell division is how organisms grow and repair themselves. There are two main types: mitosis and meiosis...",
      "In mitosis, one cell divides to produce two identical daughter cells with the same number of chromosomes.",
      "Meiosis is different — it produces four cells with half the chromosomes, which is essential for reproduction...",
    ],
    question: "How many daughter cells does mitosis produce?",
    options: [
      { id: "A", text: "2", correct: true },
      { id: "B", text: "4", correct: false },
      { id: "C", text: "1", correct: false },
    ],
    chapters: [
      { t: "Cell Cycle Overview", time: "0:00", done: true },
      { t: "Mitosis Phases", time: "3:00", current: true },
      { t: "Meiosis Intro", time: "8:00" },
      { t: "Comparison", time: "14:00" },
    ],
  },
  English: {
    lessonTitle: "Lesson 3: Punctuation Rules",
    transcript: [
      "Punctuation marks help readers understand the meaning and flow of your writing...",
      "Commas separate items in a list, join clauses, and set off introductory phrases.",
      "Semicolons connect closely related independent clauses without a conjunction...",
    ],
    question: "Which punctuation joins two related independent clauses?",
    options: [
      { id: "A", text: "Semicolon", correct: true },
      { id: "B", text: "Comma", correct: false },
      { id: "C", text: "Colon", correct: false },
    ],
    chapters: [
      { t: "Overview", time: "0:00", done: true },
      { t: "Commas", time: "1:30", done: true },
      { t: "Semicolons", time: "4:00", current: true },
      { t: "Practice", time: "6:30" },
    ],
  },
  Arabic: {
    lessonTitle: "Lesson 2: Connected Letters",
    transcript: [
      "In Arabic, most letters change form depending on their position in the word — initial, medial, or final...",
      "For example, the letter 'ba' (ب) looks different at the start, middle, and end of a word.",
      "Six letters never connect to the letter after them: alif, dal, dhal, ra, zay, and waw...",
    ],
    question: "How many letters never connect to the next letter?",
    options: [
      { id: "A", text: "6", correct: true },
      { id: "B", text: "4", correct: false },
      { id: "C", text: "8", correct: false },
    ],
    chapters: [
      { t: "Letter Forms", time: "0:00", done: true },
      { t: "Connection Rules", time: "3:30", current: true },
      { t: "Practice Writing", time: "8:00" },
      { t: "Quiz", time: "12:00" },
    ],
  },
  History: {
    lessonTitle: "Lesson 1: Mesopotamia",
    transcript: [
      "Mesopotamia, located between the Tigris and Euphrates rivers, is often called the 'Cradle of Civilization'...",
      "The Sumerians developed one of the first writing systems — cuneiform — around 3400 BCE.",
      "They also created the first known legal code, irrigation systems, and mathematical concepts...",
    ],
    question: "What writing system did the Sumerians develop?",
    options: [
      { id: "A", text: "Cuneiform", correct: true },
      { id: "B", text: "Hieroglyphics", correct: false },
      { id: "C", text: "Alphabet", correct: false },
    ],
    chapters: [
      { t: "Geography", time: "0:00", done: true },
      { t: "Sumerian Culture", time: "4:00", current: true },
      { t: "Inventions", time: "10:00" },
      { t: "Legacy", time: "15:00" },
    ],
  },
};

export default function SubjectsLessons() {
  const [activeSubject, setActiveSubject] = useState("Math");
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({ "Section 1: Fractions": true });
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showDetail, setShowDetail] = useState(false);
  const [panelCollapsed, setPanelCollapsed] = useState(false);
  const { toast } = useToast();

  const sections = subjectSections[activeSubject] || [];
  const content = subjectLessonContent[activeSubject];
  const activeSubjectData = subjects.find(s => s.name === activeSubject)!;

  const toggleSection = (title: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedSections(prev => ({ ...prev, [title]: !prev[title] }));
  };

  const handleSubjectClick = (name: string) => {
    setActiveSubject(name);
    setSelectedAnswer(null);
    setShowDetail(true);
    const firstSection = subjectSections[name]?.[0]?.title;
    setExpandedSections(firstSection ? { [firstSection]: true } : {});
  };

  const handleAskTutor = () => {
    toast({ title: "AI Tutor Connected", description: "The tutor is ready for your questions!" });
  };

  return (
    <Layout title="Subjects & Lessons" subtitle="Choose a subject to start learning" noScroll>
      <div className="flex h-full overflow-hidden relative">
        <div className={cn(
          "lg:border-r border-border/60 bg-card/50 flex flex-col h-full overflow-y-auto custom-scrollbar shadow-[4px_0_24px_rgba(0,0,0,0.01)] lg:shrink-0 transition-all duration-300",
          panelCollapsed ? "lg:w-0 lg:overflow-hidden lg:border-r-0" : "lg:w-[400px]",
          showDetail ? "hidden lg:flex" : "w-full pb-safe-nav lg:pb-0"
        )}>
          <div className={cn("p-6 space-y-3", panelCollapsed && "lg:hidden")}>
            {subjects.map((subj) => {
              const isActive = activeSubject === subj.name;
              return (
                <div key={subj.name} className="space-y-2">
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => handleSubjectClick(subj.name)}
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-300 border",
                      isActive 
                        ? "bg-card shadow-md border-border/80 ring-1 ring-primary/20" 
                        : "bg-background/50 hover:bg-card border-transparent hover:shadow-sm"
                    )}
                  >
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-sm shrink-0", subj.bg)}>
                      {subj.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-bold text-base text-foreground">{subj.name}</p>
                        <span className="text-sm font-bold" style={{ color: subj.color }}>{subj.progress}%</span>
                      </div>
                      <p className="text-xs font-medium text-muted-foreground truncate">{subj.lessons} lessons • {subj.sections} sections</p>
                      <div className="h-1.5 rounded-full mt-2.5 bg-muted overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${subj.progress}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full rounded-full" 
                          style={{ background: subj.color }} 
                        />
                      </div>
                    </div>
                  </motion.div>

                  <AnimatePresence>
                    {isActive && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-2 ml-6 pl-6 border-l-2 border-border/60 space-y-2 py-2">
                          {sections.map((section) => {
                            const isExpanded = expandedSections[section.title];
                            return (
                              <div key={section.title}>
                                <div 
                                  onClick={(e) => toggleSection(section.title, e)}
                                  className="flex items-center gap-2 px-3 py-2 rounded-xl cursor-pointer hover:bg-accent/50 transition-colors group"
                                >
                                  <ChevronDown className={cn("w-4 h-4 transition-transform duration-300", isExpanded ? "rotate-0 text-primary" : "-rotate-90 text-muted-foreground")} />
                                  <span className={cn("text-sm font-bold transition-colors", isExpanded ? "text-primary" : "text-muted-foreground group-hover:text-foreground")}>
                                    {section.title}
                                  </span>
                                </div>
                                <AnimatePresence>
                                  {isExpanded && (
                                    <motion.div 
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: "auto" }}
                                      exit={{ opacity: 0, height: 0 }}
                                      className="ml-6 space-y-1 mt-1"
                                    >
                                      {section.lessons.map((lesson) => (
                                        <div key={lesson.num} 
                                          className={cn(
                                            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs cursor-pointer transition-all hover:scale-[1.02]",
                                            lesson.current ? "bg-accent/80 font-bold shadow-sm" : "hover:bg-muted/50 font-medium"
                                          )}
                                        >
                                          {lesson.done ? <CheckCircle className="w-4 h-4 text-green-500 shrink-0" /> :
                                           lesson.current ? <Play className="w-4 h-4 text-primary shrink-0 fill-primary/20" /> :
                                           <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/30 shrink-0" />}
                                          <span className={cn("flex-1 line-clamp-1", lesson.current ? "text-primary" : lesson.done ? "text-foreground" : "text-muted-foreground")}>
                                            {lesson.title}
                                          </span>
                                          <span className="text-muted-foreground/70 font-mono">{lesson.duration}</span>
                                        </div>
                                      ))}
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => setPanelCollapsed(!panelCollapsed)}
          className="hidden lg:flex items-center justify-center w-5 hover:w-6 shrink-0 bg-border/30 hover:bg-border/60 transition-all duration-200 cursor-pointer group z-10"
          title={panelCollapsed ? "Show subjects" : "Hide subjects"}
        >
          {panelCollapsed ? (
            <PanelLeftOpen className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
          ) : (
            <PanelLeftClose className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground transition-colors" />
          )}
        </button>

        <div className={cn(
          "flex-1 p-4 lg:p-8 overflow-y-auto custom-scrollbar space-y-6 pb-24 lg:pb-24",
          showDetail ? "block" : "hidden lg:block"
        )}>
          <button
            onClick={() => setShowDetail(false)}
            className="lg:hidden flex items-center gap-2 text-sm font-bold text-primary mb-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Subjects
          </button>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSubject}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="rounded-[2rem] overflow-hidden shadow-xl ring-1 ring-border/50 bg-[#0F0A1F] relative group">
                <div className="relative aspect-video max-h-[400px] w-full bg-gradient-to-br from-[#1a1035] to-[#2d1b69]">
                  <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_50%,rgba(124,58,237,0.4),transparent_60%)]" />
                  
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center transform transition-transform duration-500 group-hover:scale-105">
                      <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center bg-gradient-to-br from-primary to-secondary shadow-[0_0_60px_rgba(124,58,237,0.5)] ring-4 ring-white/10 transition-all hover:shadow-[0_0_80px_rgba(124,58,237,0.7)]"
                      >
                        <Play className="w-10 h-10 text-white fill-white ml-2" />
                      </motion.button>
                      <h2 className="text-2xl text-white font-bold tracking-tight">{content.lessonTitle}</h2>
                      <div className="flex items-center justify-center gap-2 mt-2">
                        <span className="text-sm px-3 py-1 rounded-full border border-white/20 text-white/80 font-medium" style={{ borderColor: `${activeSubjectData.color}50`, color: activeSubjectData.color }}>
                          {activeSubjectData.icon} {activeSubject}
                        </span>
                        <span className="text-primary-foreground/70 font-medium">AI Avatar Teacher</span>
                      </div>
                    </div>
                  </div>

                  <div className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-full bg-primary/80 backdrop-blur-md border border-white/10 shadow-lg">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_#4ade80]" />
                    <span className="text-xs text-white font-bold tracking-wider">LIVE LESSON</span>
                  </div>

                  <div className="absolute top-6 right-6 flex gap-3">
                    <button className="p-3 rounded-xl bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors border border-white/5">
                      <Volume2 className="w-5 h-5 text-white" />
                    </button>
                    <button className="p-3 rounded-xl bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors border border-white/5">
                      <Bookmark className="w-5 h-5 text-white" />
                    </button>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 px-6 pb-6 bg-gradient-to-t from-black/80 to-transparent pt-20">
                    <div className="flex items-center justify-between text-xs text-white/80 mb-3 font-medium">
                      <div className="flex items-center gap-3">
                        <span className="font-mono">3:42 / 18:00</span>
                        <span className="w-1 h-1 rounded-full bg-white/30" />
                        <span>1.0x speed</span>
                      </div>
                      <HelpCircle className="w-4 h-4 hover:text-white cursor-pointer" />
                    </div>
                    <div className="h-2 rounded-full bg-white/20 cursor-pointer overflow-hidden group/bar relative">
                      <div className="absolute h-full bg-gradient-to-r from-primary to-secondary w-[20%] relative">
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg opacity-0 group-hover/bar:opacity-100 transition-opacity" />
                      </div>
                    </div>
                  </div>

                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute right-8 bottom-24 w-24 h-24 rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white/10 bg-gradient-to-br from-primary to-secondary"
                  >
                    <div className="w-full h-full flex items-center justify-center p-2 bg-black/20 backdrop-blur-sm">
                      <img src={`${import.meta.env.BASE_URL}images/aplus-logo.png`} alt="AI Tutor" className="w-12 h-12 object-contain drop-shadow-lg" />
                    </div>
                  </motion.div>
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-card rounded-3xl p-7 shadow-sm border border-border/60 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-5">
                    <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-primary" />
                      Lesson Transcript
                    </h3>
                    <span className="text-xs px-3 py-1.5 rounded-xl bg-accent text-primary font-bold">Auto-generated</span>
                  </div>
                  <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                    {content.transcript.map((line, i) => (
                      <p key={i} className={cn(
                        "p-3 rounded-xl",
                        i === 0 ? "bg-muted/30 border border-border/50" :
                        i === 1 ? "bg-accent/30 border border-primary/10 shadow-sm" :
                        "opacity-60 hover:opacity-100 transition-opacity cursor-default"
                      )}>
                        <span className="font-bold text-primary mr-2">AI Tutor:</span> {line}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="bg-card rounded-3xl p-7 shadow-sm border border-border/60 hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-bold text-foreground mb-5 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    Chapters
                  </h3>
                  <div className="space-y-2">
                    {content.chapters.map((ch) => (
                      <motion.div 
                        whileHover={{ scale: 1.02, x: 5 }}
                        key={ch.t} 
                        className={cn(
                          "flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-sm transition-colors",
                          ch.current ? "bg-accent shadow-sm ring-1 ring-primary/20 font-bold" : "hover:bg-muted font-medium"
                        )}
                      >
                        {ch.done ? <CheckCircle className="w-4 h-4 text-green-500" /> :
                         ch.current ? <Play className="w-4 h-4 text-primary fill-primary/20 animate-pulse" /> :
                         <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/30" />}
                        <span className={cn("flex-1", ch.current ? "text-primary" : "text-foreground")}>{ch.t}</span>
                        <span className="text-muted-foreground font-mono text-xs bg-background px-2 py-1 rounded-md">{ch.time}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              <motion.div 
                whileHover={{ y: -2 }}
                className="bg-card rounded-3xl p-7 shadow-lg shadow-primary/5 border-2 border-primary/20 overflow-hidden relative"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 relative">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/30">
                      <span className="text-white text-lg font-bold">?</span>
                    </div>
                    <div>
                      <span className="text-lg font-bold text-primary">Checkpoint Question</span>
                      <p className="text-sm text-muted-foreground font-medium">Test your understanding</p>
                    </div>
                  </div>
                  <span className="sm:ml-auto text-xs px-3 py-1.5 rounded-full bg-orange-50 text-orange-600 font-bold border border-orange-100 flex items-center gap-1 shadow-sm">
                    <Zap className="w-3 h-3 fill-orange-600" /> +10 XP
                  </span>
                </div>

                <p className="text-xl font-bold text-foreground mb-6 relative">{content.question}</p>
                
                <div className="grid sm:grid-cols-3 gap-4 relative">
                  {content.options.map((opt) => {
                    const isSelected = selectedAnswer === opt.id;
                    const showStatus = selectedAnswer !== null;
                    
                    return (
                      <motion.div 
                        whileHover={{ scale: showStatus ? 1 : 1.02 }}
                        whileTap={{ scale: showStatus ? 1 : 0.98 }}
                        key={opt.id} 
                        onClick={() => !showStatus && setSelectedAnswer(opt.id)}
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300",
                          showStatus && opt.correct ? "border-green-500 bg-green-50 shadow-md shadow-green-500/10" : 
                          showStatus && isSelected && !opt.correct ? "border-red-500 bg-red-50 shadow-md shadow-red-500/10" :
                          !showStatus && isSelected ? "border-primary bg-primary/5" :
                          !showStatus ? "border-border hover:border-primary/50 hover:bg-muted bg-card" : "border-border/50 bg-card/50 opacity-60 cursor-not-allowed"
                        )}
                      >
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shadow-sm transition-colors duration-300",
                          showStatus && opt.correct ? "bg-green-500 text-white" : 
                          showStatus && isSelected && !opt.correct ? "bg-red-500 text-white" :
                          "bg-muted text-muted-foreground"
                        )}>
                          {showStatus && opt.correct ? <CheckCircle className="w-5 h-5" /> : opt.id}
                        </div>
                        <span className={cn(
                          "text-base font-bold",
                          showStatus && opt.correct ? "text-green-700" :
                          showStatus && isSelected && !opt.correct ? "text-red-700" : "text-foreground"
                        )}>
                          {opt.text}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
                
                <AnimatePresence>
                  {selectedAnswer && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: "auto", marginTop: 24 }}
                      className="flex justify-end"
                    >
                      <button 
                        onClick={() => { setSelectedAnswer(null); toast({ title: "Progress Saved", description: "You earned +10 XP!" }) }}
                        className="px-6 py-3 rounded-xl bg-primary text-white font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all flex items-center gap-2"
                      >
                        Continue Lesson <ChevronRight className="w-4 h-4" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div 
                whileHover={{ scale: 1.01 }}
                className="flex flex-col sm:flex-row sm:items-center gap-5 p-6 rounded-3xl bg-gradient-to-br from-accent to-accent/50 border border-primary/10 shadow-sm relative overflow-hidden"
              >
                <div className="absolute right-0 bottom-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
                
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20 ring-4 ring-white relative z-10">
                  <img src={`${import.meta.env.BASE_URL}images/aplus-logo.png`} alt="AI" className="w-10 h-10 object-contain drop-shadow-md" />
                </div>
                <div className="flex-1 relative z-10">
                  <p className="text-sm font-bold text-primary uppercase tracking-wider mb-1">AI Tutor Assistant</p>
                  <p className="text-base font-medium text-foreground">Need help understanding this lesson? Ask me anything!</p>
                </div>
                <button 
                  onClick={handleAskTutor}
                  className="px-6 py-3.5 rounded-xl font-bold text-white bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 shrink-0 relative z-10"
                >
                  <MessageSquare className="w-5 h-5 fill-white/20" /> Ask Question
                </button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Layout>
  );
}
