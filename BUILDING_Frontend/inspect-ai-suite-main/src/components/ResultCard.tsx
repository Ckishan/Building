import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Droplets, Paintbrush, Zap, Brain, Clock, Layers } from "lucide-react";
import { cn } from "@/lib/utils";

export type DefectType = "crack" | "moisture" | "paint" | "spalling" | "normal";

export interface AnalysisResult {
  defect: DefectType;
  label: string;
  confidence: number;
  severity: "low" | "medium" | "high" | "none";
  description: string;
  recommendations: string[];
  processingTime: number;
}

const DEFECT_META: Record<DefectType, { icon: typeof AlertTriangle; color: string; bg: string }> = {
  crack:    { icon: Zap,         color: "text-destructive", bg: "from-destructive/20 to-destructive/5" },
  moisture: { icon: Droplets,    color: "text-secondary",   bg: "from-secondary/20 to-secondary/5" },
  paint:    { icon: Paintbrush,  color: "text-warning",     bg: "from-warning/20 to-warning/5" },
  spalling: { icon: Layers,      color: "text-destructive", bg: "from-destructive/20 to-destructive/5" },
  normal:   { icon: CheckCircle2, color: "text-success",    bg: "from-success/20 to-success/5" },
};

const SEVERITY_BADGE = {
  low:    "bg-success/15 text-success border-success/30",
  medium: "bg-warning/15 text-warning border-warning/30",
  high:   "bg-destructive/15 text-destructive border-destructive/30",
  none:   "bg-success/15 text-success border-success/30",
};

interface ResultCardProps {
  result: AnalysisResult;
}

export const ResultCard = ({ result }: ResultCardProps) => {
  const meta = DEFECT_META[result.defect];
  const Icon = meta.icon;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (result.confidence / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-5"
    >
      {/* Header card */}
      <div className={cn("relative overflow-hidden rounded-2xl p-6 glass-card-elevated bg-gradient-to-br", meta.bg)}>
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-gradient-primary opacity-10 blur-3xl" />

        <div className="relative flex items-start gap-5">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
            className={cn("w-16 h-16 rounded-2xl flex items-center justify-center bg-card shadow-soft", meta.color)}
          >
            <Icon className="w-8 h-8" />
          </motion.div>

          <div className="flex-1 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 mb-1.5"
            >
              <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border", SEVERITY_BADGE[result.severity])}>
                {result.severity === "none" ? "No Defect" : `${result.severity} severity`}
              </span>
            </motion.div>
            <motion.h3
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-2xl font-bold mb-1"
            >
              {result.label}
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="text-sm text-muted-foreground"
            >
              {result.description}
            </motion.p>
          </div>

          {/* Circular confidence */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="relative w-28 h-28 flex-shrink-0"
          >
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r={radius} stroke="hsl(var(--muted))" strokeWidth="8" fill="none" />
              <motion.circle
                cx="60" cy="60" r={radius}
                stroke="url(#confGrad)"
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: offset }}
                transition={{ delay: 0.4, duration: 1.2, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="confGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" />
                  <stop offset="100%" stopColor="hsl(var(--secondary))" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-2xl font-bold gradient-text"
              >
                {result.confidence.toFixed(1)}%
              </motion.span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">Confidence</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: Brain, label: "Model", value: "EffieicientNet-B0" },
          { icon: Clock, label: "Time", value: `${result.processingTime}ms` },
          { icon: Layers, label: "Classes", value: "5 types" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.08 }}
            className="glass-card rounded-xl p-3 hover:shadow-soft transition-smooth"
          >
            <stat.icon className="w-4 h-4 text-muted-foreground mb-1.5" />
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{stat.label}</p>
            <p className="text-sm font-semibold">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass-card rounded-2xl p-5"
      >
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-4 h-4 text-primary" />
          <h4 className="font-semibold text-sm">Recommended Actions</h4>
        </div>
        <ul className="space-y-2">
          {result.recommendations.map((rec, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="flex items-start gap-2.5 text-sm text-muted-foreground"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-primary mt-1.5 flex-shrink-0" />
              <span>{rec}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
};

export const ResultSkeleton = () => (
  <div className="space-y-5">
    <div className="glass-card-elevated rounded-2xl p-6">
      <div className="flex items-start gap-5">
        <div className="w-16 h-16 rounded-2xl skeleton-shimmer" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-24 rounded skeleton-shimmer" />
          <div className="h-6 w-48 rounded skeleton-shimmer" />
          <div className="h-3 w-full rounded skeleton-shimmer" />
        </div>
        <div className="w-28 h-28 rounded-full skeleton-shimmer" />
      </div>
    </div>
    <div className="grid grid-cols-3 gap-3">
      {[0, 1, 2].map((i) => <div key={i} className="h-20 rounded-xl skeleton-shimmer" />)}
    </div>
    <div className="h-32 rounded-2xl skeleton-shimmer" />
  </div>
);

export const EmptyResult = () => (
  <div className="glass-card rounded-2xl p-10 text-center min-h-[400px] flex flex-col items-center justify-center">
    <div className="relative mb-5">
      <div className="absolute inset-0 bg-gradient-primary blur-2xl opacity-20" />
      <div className="relative w-16 h-16 rounded-2xl bg-accent/50 flex items-center justify-center">
        <Brain className="w-8 h-8 text-muted-foreground" />
      </div>
    </div>
    <h3 className="font-semibold text-lg mb-1">Awaiting Analysis</h3>
    <p className="text-sm text-muted-foreground max-w-xs">
      Upload an image of a building surface and run the AI inference to see detection results here.
    </p>
  </div>
);
