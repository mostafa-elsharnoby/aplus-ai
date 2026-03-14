import { useState, useEffect } from "react";
import { BookOpen, HelpCircle, MessageSquare, BarChart3, Users, User, Zap, Flame, ChevronsLeft, ChevronsRight } from "lucide-react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const SIDEBAR_COLLAPSED_KEY = "sidebar-collapsed";

const navItems = [
  { icon: BookOpen, label: "Subjects & Lessons", path: "/" },
  { icon: HelpCircle, label: "Question Bank", path: "/questions" },
  { icon: MessageSquare, label: "Tutor Helper", path: "/tutor" },
  { icon: BarChart3, label: "Dashboard", path: "/dashboard" },
  { icon: Users, label: "Community", path: "/community" },
  { icon: User, label: "Profile", path: "/profile" },
];

export function Sidebar() {
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_COLLAPSED_KEY) === "true";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(collapsed));
    } catch {}
  }, [collapsed]);

  return (
    <aside
      className={cn(
        "h-screen bg-card border-r border-border hidden lg:flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)] sticky top-0 shrink-0 z-50 transition-all duration-300 ease-in-out",
        collapsed ? "w-[64px]" : "w-[280px]"
      )}
    >
      <div className={cn("border-b border-border/50", collapsed ? "px-3 py-6" : "px-6 py-6")}>
        <Link href="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-sm group-hover:shadow-md transition-all group-hover:scale-105 shrink-0">
            <img src={`${import.meta.env.BASE_URL}images/aplus-logo.png`} alt="A+ AI" className="w-full h-full object-cover" />
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h1 className="font-display font-bold text-xl text-primary tracking-tight whitespace-nowrap">A+ AI</h1>
              <p className="text-xs text-muted-foreground font-medium tracking-wide whitespace-nowrap">Smart Learning</p>
            </div>
          )}
        </Link>
      </div>

      <div className={cn(collapsed ? "px-2 py-5" : "px-4 py-5")}>
        <div className={cn(
          "rounded-2xl bg-gradient-to-br from-accent to-accent/50 border border-primary/10 shadow-inner",
          collapsed ? "p-2 flex items-center justify-center" : "p-4"
        )}>
          {collapsed ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/25">
                  <Zap className="w-5 h-5 text-white fill-white/20" />
                </div>
              </TooltipTrigger>
              <TooltipContent side="right">2,840 XP</TooltipContent>
            </Tooltip>
          ) : (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/25">
                  <Zap className="w-5 h-5 text-white fill-white/20" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">XP Points</p>
                  <p className="text-base font-display font-bold text-primary">2,840 <span className="text-xs text-primary/70">XP</span></p>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center bg-orange-50 px-2 py-1.5 rounded-lg border border-orange-100">
                <Flame className="w-4 h-4 text-orange-500 fill-orange-500/20 mb-0.5" />
                <span className="text-xs font-bold text-orange-600 leading-none">12</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <nav className={cn("flex-1 py-2 space-y-1.5 overflow-y-auto", collapsed ? "px-2" : "px-3")}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path || (item.path !== "/" && location.startsWith(item.path));

          const linkContent = (
            <Link key={item.path} href={item.path}
              className={cn(
                "flex items-center gap-3 rounded-xl cursor-pointer transition-all duration-200 group",
                collapsed ? "px-0 py-3.5 justify-center" : "px-4 py-3.5",
                isActive
                  ? "bg-accent/80 text-primary shadow-sm border border-primary/10"
                  : "hover:bg-muted/80 text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className={cn("w-5 h-5 transition-transform duration-300 shrink-0", isActive ? "scale-110" : "group-hover:scale-110")} />
              {!collapsed && (
                <>
                  <span className={cn("text-sm tracking-wide whitespace-nowrap", isActive ? "font-bold" : "font-medium")}>
                    {item.label}
                  </span>
                  {isActive && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(124,58,237,0.6)] animate-pulse" />
                  )}
                </>
              )}
            </Link>
          );

          if (collapsed) {
            return (
              <Tooltip key={item.path}>
                <TooltipTrigger asChild>{linkContent}</TooltipTrigger>
                <TooltipContent side="right">{item.label}</TooltipContent>
              </Tooltip>
            );
          }

          return linkContent;
        })}
      </nav>

      <div className={cn(
        "rounded-2xl bg-card border border-border/60 shadow-sm hover:shadow-md transition-shadow cursor-pointer",
        collapsed ? "p-2 m-2 flex items-center justify-center" : "p-4 m-4"
      )}>
        {collapsed ? (
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-display font-bold text-sm bg-gradient-to-br from-primary to-secondary shadow-md shadow-primary/20 shrink-0 ring-2 ring-background">
                AH
              </div>
            </TooltipTrigger>
            <TooltipContent side="right">Ahmed Hassan</TooltipContent>
          </Tooltip>
        ) : (
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-display font-bold text-sm bg-gradient-to-br from-primary to-secondary shadow-md shadow-primary/20 shrink-0 ring-2 ring-background">
              AH
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-foreground truncate">Ahmed Hassan</p>
              <p className="text-xs text-muted-foreground font-medium truncate">Grade 8 • Math Pro</p>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={() => setCollapsed(!collapsed)}
        className="mx-auto mb-4 p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <ChevronsRight className="w-5 h-5" /> : <ChevronsLeft className="w-5 h-5" />}
      </button>
    </aside>
  );
}
