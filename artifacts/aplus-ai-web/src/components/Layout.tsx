import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { BottomNav } from "./BottomNav";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

interface LayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  extraHeader?: ReactNode;
  noScroll?: boolean;
}

export function Layout({ children, title, subtitle, extraHeader, noScroll }: LayoutProps) {
  const [location, setLocation] = useLocation();
  const isRoot = location === "/" || location === "";

  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      setLocation("/");
    }
  };

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0 relative">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />
        
        {title && (
          <header className="flex items-center justify-between px-4 py-4 lg:px-10 lg:py-6 bg-background/80 backdrop-blur-xl border-b border-border/50 sticky top-0 z-10 shrink-0 transition-all gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {!isRoot && (
                <motion.button
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  onClick={handleBack}
                  className="p-2 -ml-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors shrink-0"
                  aria-label="Go back"
                >
                  <ArrowLeft className="w-5 h-5" />
                </motion.button>
              )}
              <div className="min-w-0">
                <motion.h1 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-xl lg:text-3xl font-display font-bold text-foreground truncate"
                >
                  {title}
                </motion.h1>
                {subtitle && (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-xs lg:text-sm mt-0.5 lg:mt-1 font-medium text-muted-foreground truncate"
                  >
                    {subtitle}
                  </motion.p>
                )}
              </div>
            </div>
            {extraHeader && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 shrink-0"
              >
                {extraHeader}
              </motion.div>
            )}
          </header>
        )}
        
        <div className={cn("flex-1 min-h-0", !noScroll && "overflow-auto")}>
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={cn("h-full", noScroll ? "flex flex-col" : "p-4 pb-20 lg:p-8 lg:pb-8")}
          >
            {children}
          </motion.div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
