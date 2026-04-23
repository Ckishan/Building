import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, Image as ImageIcon, X, Camera, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface UploadZoneProps {
  preview: string | null;
  onFileSelect: (file: File, dataUrl: string) => void;
  onClear: () => void;
  onAnalyze: () => void;
  isProcessing: boolean;
}

export const UploadZone = ({ preview, onFileSelect, onClear, onAnalyze, isProcessing }: UploadZoneProps) => {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => onFileSelect(file, e.target?.result as string);
    reader.readAsDataURL(file);
  }, [onFileSelect]);

  return (
    <div className="space-y-5">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          const file = e.dataTransfer.files[0];
          if (file) handleFile(file);
        }}
        onClick={() => !preview && inputRef.current?.click()}
        className={cn(
          "relative rounded-2xl overflow-hidden transition-smooth cursor-pointer group",
          "border-2 border-dashed",
          dragging
            ? "border-primary bg-primary/5 scale-[1.01]"
            : "border-border hover:border-primary/50 hover:bg-accent/30",
          preview ? "border-solid border-border/50 cursor-default" : "min-h-[320px]"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />

        <AnimatePresence mode="wait">
          {preview ? (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative"
            >
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={preview}
                  alt="Upload preview"
                  className="w-full h-[320px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {isProcessing && (
                  <div className="absolute inset-0 bg-background/40 backdrop-blur-sm flex items-center justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-primary blur-2xl opacity-60 animate-pulse-ring" />
                      <div className="relative w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
                        <Sparkles className="w-9 h-9 text-primary-foreground animate-spin" style={{ animationDuration: "3s" }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); onClear(); }}
                className="absolute top-3 right-3 w-9 h-9 rounded-full glass-card-elevated flex items-center justify-center hover:scale-110 transition-bounce"
                aria-label="Remove image"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center text-center p-10 min-h-[320px]"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative mb-5"
              >
                <div className="absolute inset-0 bg-gradient-primary blur-2xl opacity-30" />
                <div className="relative w-20 h-20 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-elegant">
                  <UploadCloud className="w-10 h-10 text-primary-foreground" />
                </div>
              </motion.div>
              <h3 className="text-lg font-semibold mb-1">Drop your building image here</h3>
              <p className="text-sm text-muted-foreground mb-4 max-w-sm">
                or click to browse. JPG, PNG up to 10MB. Best results with high-resolution surface shots.
              </p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <ImageIcon className="w-4 h-4" />
                <span>JPG · PNG · WEBP</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          size="lg"
          onClick={() => inputRef.current?.click()}
          className="flex-1 h-12 rounded-xl border-border/60 hover:bg-accent/50 hover:border-primary/40 transition-smooth group"
          disabled={isProcessing}
        >
          <Camera className="w-4 h-4 mr-2 transition-transform group-hover:scale-110" />
          {preview ? "Replace Image" : "Browse Files"}
        </Button>
        <Button
          size="lg"
          onClick={onAnalyze}
          disabled={!preview || isProcessing}
          className="flex-1 h-12 rounded-xl bg-gradient-primary hover:opacity-95 text-primary-foreground border-0 shadow-soft hover:shadow-glow transition-smooth group relative overflow-hidden"
        >
          <span className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-smooth" />
          <Sparkles className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
          {isProcessing ? "Analyzing..." : "Analyze with AI"}
        </Button>
      </div>
    </div>
  );
};
