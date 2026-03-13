import { LayoutDashboard, BookOpen, Camera, BarChart2, BookMarked, Settings, Star, Zap, Flame } from "lucide-react";

interface SidebarProps {
  active?: string;
}

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: BookOpen, label: "Study Session", id: "study" },
  { icon: Camera, label: "Homework Scanner", id: "scanner" },
  { icon: BarChart2, label: "My Progress", id: "progress" },
  { icon: BookMarked, label: "Subjects", id: "subjects" },
  { icon: Settings, label: "Settings", id: "settings" },
];

export function Sidebar({ active = "dashboard" }: SidebarProps) {
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-slate-100 flex flex-col shadow-sm">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #2E7BFF, #7A5FFF)" }}>
            <Star className="w-5 h-5 text-white fill-white" />
          </div>
          <div>
            <span className="font-bold text-lg" style={{ color: "#0F172A" }}>A<span style={{ color: "#2E7BFF" }}>+</span> AI</span>
            <p className="text-xs" style={{ color: "#64748B" }}>Smart Tutor</p>
          </div>
        </div>
      </div>

      {/* XP & Streak */}
      <div className="px-4 py-4 mx-3 my-3 rounded-2xl" style={{ background: "linear-gradient(135deg, #EEF4FF, #F0EBFF)" }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #2E7BFF, #7A5FFF)" }}>
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: "#64748B" }}>XP Points</p>
              <p className="text-sm font-bold" style={{ color: "#2E7BFF" }}>2,840 XP</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-bold text-orange-500">12</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <div
              key={item.id}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${isActive ? "shadow-sm" : "hover:bg-slate-50"}`}
              style={isActive ? { background: "linear-gradient(135deg, #EEF4FF, #F0EBFF)" } : {}}
            >
              <Icon
                className="w-5 h-5"
                style={{ color: isActive ? "#2E7BFF" : "#64748B" }}
              />
              <span
                className={`text-sm ${isActive ? "font-semibold" : "font-medium"}`}
                style={{ color: isActive ? "#2E7BFF" : "#64748B" }}
              >
                {item.label}
              </span>
              {isActive && <div className="ml-auto w-2 h-2 rounded-full" style={{ background: "#2E7BFF" }} />}
            </div>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="px-4 py-4 border-t border-slate-100 mx-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center text-white font-bold text-sm" style={{ background: "linear-gradient(135deg, #2E7BFF, #7A5FFF)" }}>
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
