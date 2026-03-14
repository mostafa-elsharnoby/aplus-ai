import { BookOpen, HelpCircle, MessageSquare, BarChart3, Users, User, Zap, Flame } from "lucide-react";

interface SidebarProps {
  active?: string;
}

const navItems = [
  { icon: BookOpen, label: "Subjects & Lessons", id: "subjects" },
  { icon: HelpCircle, label: "Question Bank", id: "questions" },
  { icon: MessageSquare, label: "Tutor Helper", id: "tutor" },
  { icon: BarChart3, label: "Dashboard", id: "dashboard" },
  { icon: Users, label: "Community", id: "community" },
  { icon: User, label: "Profile", id: "profile" },
];

export function Sidebar({ active = "subjects" }: SidebarProps) {
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-slate-100 flex flex-col shadow-sm">
      <div className="px-6 py-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <img src="/__mockup/images/aplus-logo.png" alt="A+ AI" className="w-10 h-10 object-contain" />
          <div>
            <span className="font-bold text-lg" style={{ color: "#7C3AED" }}>A+ AI</span>
            <p className="text-xs" style={{ color: "#64748B" }}>Smart Learning</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 mx-3 my-3 rounded-2xl" style={{ background: "linear-gradient(135deg, #F5F3FF, #EDE9FE)" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: "#64748B" }}>XP Points</p>
              <p className="text-sm font-bold" style={{ color: "#7C3AED" }}>2,840 XP</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-bold text-orange-500">12</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <div
              key={item.id}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${isActive ? "shadow-sm" : "hover:bg-slate-50"}`}
              style={isActive ? { background: "linear-gradient(135deg, #F5F3FF, #EDE9FE)" } : {}}
            >
              <Icon
                className="w-5 h-5"
                style={{ color: isActive ? "#7C3AED" : "#64748B" }}
              />
              <span
                className={`text-sm ${isActive ? "font-semibold" : "font-medium"}`}
                style={{ color: isActive ? "#7C3AED" : "#64748B" }}
              >
                {item.label}
              </span>
              {isActive && <div className="ml-auto w-2 h-2 rounded-full" style={{ background: "#7C3AED" }} />}
            </div>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-slate-100 mx-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center text-white font-bold text-sm" style={{ background: "linear-gradient(135deg, #7C3AED, #A855F7)" }}>
            AH
          </div>
          <div>
            <p className="text-sm font-semibold" style={{ color: "#0F172A" }}>Ahmed Hassan</p>
            <p className="text-xs" style={{ color: "#64748B" }}>Grade 8 • Math Pro</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
