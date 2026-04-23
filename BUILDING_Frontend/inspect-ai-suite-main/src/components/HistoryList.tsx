import { motion } from "framer-motion";
import { Clock, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DefectType } from "./ResultCard";

export interface HistoryItem {
  id: string;
  preview: string;
  label: string;
  defect: DefectType;
  confidence: number;
  timestamp: string;
}

const DEFECT_DOT: Record<DefectType, string> = {
  crack: "bg-destructive",
  moisture: "bg-secondary",
  paint: "bg-warning",
  spalling: "bg-destructive",
  normal: "bg-success",
};

interface HistoryListProps {
  items: HistoryItem[];
  onSelect?: (item: HistoryItem) => void;
}

export const HistoryList = ({ items, onSelect }: HistoryListProps) => {
  if (items.length === 0) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center">
        <Clock className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
        <p className="text-sm font-medium">No history yet</p>
        <p className="text-xs text-muted-foreground mt-1">Your analyzed images will appear here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <motion.button
          key={item.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
          onClick={() => onSelect?.(item)}
          className="w-full flex items-center gap-3 p-3 glass-card rounded-xl hover:shadow-soft hover:scale-[1.01] transition-smooth text-left group"
        >
          <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
            {item.preview ? (
              <img src={item.preview} alt={item.label} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
            ) : (
              <ImageIcon className="w-5 h-5 text-muted-foreground absolute inset-0 m-auto" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className={cn("w-1.5 h-1.5 rounded-full", DEFECT_DOT[item.defect])} />
              <p className="font-medium text-sm truncate">{item.label}</p>
            </div>
            <p className="text-xs text-muted-foreground">{item.timestamp}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold gradient-text">{item.confidence.toFixed(0)}%</p>
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">conf.</p>
          </div>
        </motion.button>
      ))}
    </div>
  );
};
