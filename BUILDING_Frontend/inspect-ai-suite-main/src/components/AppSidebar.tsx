import { Home, Upload, History, Info, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

interface SidebarProps {
  active?: string;
  onChange?: (id: string) => void;
}

const items = [
  { id: "home", label: "Home", icon: Home, path: "/" },
  { id: "upload", label: "Upload", icon: Upload, path: "/" },
  { id: "history", label: "History", icon: History, path: "/" },
  { id: "about", label: "About", icon: Info, path: "/about" },
];

export const AppSidebar = ({ active, onChange }: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const getActiveId = () => {
    if (location.pathname === "/about") return "about";
    return active || "home";
  };
  
  const handleNavClick = (item: typeof items[0]) => {
    navigate(item.path);
    onChange?.(item.id);
  };
  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-screen w-20 lg:w-64 flex-col z-40 glass-card border-r border-border/50 rounded-none">
      <div className="flex items-center gap-3 px-4 lg:px-6 h-20 border-b border-border/50">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-primary blur-md opacity-60" />
          <div className="relative w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
        </div>
        <div className="hidden lg:block">
          <p className="font-bold text-sm leading-tight">Defect AI</p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Detection System</p>
        </div>
      </div>

      <nav className="flex-1 p-3 lg:p-4 space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = getActiveId() === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item)}
              className={cn(
                "relative w-full flex items-center gap-3 px-3 lg:px-4 py-3 rounded-xl text-sm font-medium transition-smooth group",
                "hover:bg-accent/50",
                isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute inset-0 bg-gradient-to-r from-primary/15 to-secondary/10 rounded-xl border border-primary/20"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className={cn("w-5 h-5 relative z-10 transition-transform group-hover:scale-110", isActive && "text-primary")} />
              <span className="hidden lg:inline relative z-10">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-3 lg:p-4 border-t border-border/50">
        <div className="hidden lg:block glass-card rounded-xl p-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="font-semibold">Backend Connected</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
