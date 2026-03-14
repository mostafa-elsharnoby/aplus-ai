import { BookOpen, HelpCircle, MessageSquare, BarChart3, Users, User, Zap, Flame } from "lucide-react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: BookOpen, label: "Lessons", path: "/" },
  { icon: HelpCircle, label: "Questions", path: "/questions" },
  { icon: MessageSquare, label: "Tutor", path: "/tutor" },
  { icon: BarChart3, label: "Dashboard", path: "/dashboard" },
  { icon: Users, label: "Community", path: "/community" },
  { icon: User, label: "Profile", path: "/profile" },
];

export function TopNav() {
  const [location] = useLocation();

  return (
    <nav className="hidden lg:grid grid-cols-[auto_1fr_auto] items-center px-6 py-2.5 bg-card border-b border-border/60 shrink-0 z-50 shadow-[0_2px_12px_rgba(0,0,0,0.03)]">
      <Link href="/" className="flex items-center gap-2.5 group cursor-pointer shrink-0">
        <div className="relative w-9 h-9 rounded-xl overflow-hidden shadow-sm group-hover:shadow-md transition-all group-hover:scale-105">
          <img src={`${import.meta.env.BASE_URL}images/aplus-logo.png`} alt="A+ AI" className="w-full h-full object-cover" />
        </div>
        <div>
          <h1 className="font-display font-bold text-lg text-primary tracking-tight leading-tight">A+ AI</h1>
          <p className="text-[10px] text-muted-foreground font-medium tracking-wide leading-none">Smart Learning</p>
        </div>
      </Link>

      <div className="flex items-center justify-center gap-1 bg-muted/40 rounded-2xl p-1 mx-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path || (item.path !== "/" && location.startsWith(item.path));
          return (
            <Link
              key={item.path}
              href={item.path}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-card text-primary shadow-sm font-bold"
                  : "text-muted-foreground hover:text-foreground hover:bg-card/50"
              )}
            >
              <Icon className={cn("w-4 h-4 shrink-0", isActive && "scale-110")} />
              <span className="whitespace-nowrap">{item.label}</span>
            </Link>
          );
        })}
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-2 bg-accent/60 rounded-xl px-3 py-1.5 border border-primary/10">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-gradient-to-br from-primary to-secondary shadow-md shadow-primary/20">
            <Zap className="w-3.5 h-3.5 text-white fill-white/20" />
          </div>
          <div>
            <p className="text-xs font-bold text-primary leading-tight">2,840</p>
            <p className="text-[9px] text-muted-foreground font-semibold leading-none">XP</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-orange-50 rounded-xl px-2.5 py-1.5 border border-orange-100">
          <Flame className="w-4 h-4 text-orange-500 fill-orange-500/20" />
          <span className="text-sm font-bold text-orange-600">12</span>
        </div>

        <Link href="/profile" className="w-9 h-9 rounded-full flex items-center justify-center text-white font-display font-bold text-xs bg-gradient-to-br from-primary to-secondary shadow-md shadow-primary/20 ring-2 ring-background hover:scale-105 transition-transform cursor-pointer">
          AH
        </Link>
      </div>
    </nav>
  );
}
