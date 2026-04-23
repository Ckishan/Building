import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Activity, Shield, Cpu, AlertCircle } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { UploadZone } from "@/components/UploadZone";
import { ResultCard, ResultSkeleton, EmptyResult, type AnalysisResult, type DefectType } from "@/components/ResultCard";
import { HistoryList, type HistoryItem } from "@/components/HistoryList";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { predictDefect } from "@/lib/api";



const Index = () => {
  const { toast } = useToast();
  const [preview, setPreview] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const handleAnalyze = async () => {
    if (!uploadedFile) return;
    setIsProcessing(true);
    setResult(null);
    setError(null);

    try {
      const r = await predictDefect(uploadedFile);
      setResult(r);
      setHistory((prev) => [
        {
          id: Date.now().toString(),
          preview: preview || "",
          label: r.label,
          defect: r.defect as DefectType,
          confidence: r.confidence,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
        ...prev,
      ].slice(0, 6));
      
      toast({
        title: "Analysis Complete",
        description: `Detected: ${r.label} (${r.confidence}% confidence)`,
        duration: 4000,
      });
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Failed to analyze image. Please try again.";
      setError(errorMsg);
      console.error("Analysis error:", err);
      
      toast({
        title: "Analysis Failed",
        description: errorMsg,
        variant: "destructive",
        duration: 4000,
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClear = () => {
    setPreview(null);
    setResult(null);
    setUploadedFile(null);
    setError(null);
  };

  const handleFileSelect = (file: File, dataUrl: string) => {
    setUploadedFile(file);
    setPreview(dataUrl);
    setResult(null);
    setError(null);
  };

  return (
    <TooltipProvider delayDuration={200}>
      <div className="min-h-screen relative">
        {/* Animated background blobs */}
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-primary/20 blur-3xl animate-blob" />
          <div className="absolute top-1/2 right-1/4 w-96 h-96 rounded-full bg-secondary/20 blur-3xl animate-blob" style={{ animationDelay: "5s" }} />
          <div className="absolute bottom-20 left-1/3 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-blob" style={{ animationDelay: "10s" }} />
        </div>

        <AppSidebar />

        <div className="md:ml-20 lg:ml-64">
          {/* Header */}
          <header className="sticky top-0 z-30 glass-card border-b border-border/50 rounded-none">
            <div className="flex items-center justify-between px-5 lg:px-8 h-20">
              <div className="flex items-center gap-3">
                <div className="md:hidden relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
                    <Sparkles className="w-5 h-5 text-primary-foreground" />
                  </div>
                </div>
                <div>
                  <h1 className="text-lg lg:text-xl font-bold tracking-tight">
                    AI Building Defect Detection
                  </h1>
                  <p className="hidden sm:block text-xs text-muted-foreground">
                    Computer vision–powered structural analysis
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs font-medium">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
                      </span>
                      <span>Inference Live</span>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>Model serving on GPU edge</TooltipContent>
                </Tooltip>
                <ThemeToggle />
              </div>
            </div>
          </header>

          {/* Main */}
          <main className="px-5 lg:px-8 py-8 max-w-[1400px] mx-auto">
            {/* Hero */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs font-medium mb-4">
                <Sparkles className="w-3 h-3 text-primary" />
                <span className="gradient-text font-semibold">Powered by Deep Learning</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2">
                Detect <span className="gradient-text">structural defects</span> in seconds
              </h2>
              <p className="text-muted-foreground max-w-2xl">
                Upload a photo of any building surface — walls, facades, columns — and our model identifies cracks, moisture damage, paint deterioration, and more with industry-leading accuracy.
              </p>
            </motion.div>

            {/* Stat strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8"
            >
              {[
                { icon: Activity, label: "Accuracy", value: "98.2%" },
                { icon: Cpu, label: "Avg. Inference", value: "320ms" },
                { icon: Shield, label: "Defect Classes", value: "5" },
                { icon: Sparkles, label: "Images Analyzed", value: "1.2M+" },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                  className="glass-card rounded-xl p-4 hover:shadow-soft hover:-translate-y-0.5 transition-smooth"
                >
                  <s.icon className="w-4 h-4 text-primary mb-2" />
                  <p className="text-2xl font-bold">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Main grid */}
            <div className="grid lg:grid-cols-5 gap-6">
              {/* Upload column */}
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="lg:col-span-3 glass-card-elevated rounded-3xl p-6 lg:p-8"
              >
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="font-semibold text-lg">Upload Image</h3>
                    <p className="text-xs text-muted-foreground">Drag & drop or click to select</p>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md bg-accent text-accent-foreground">
                    Step 1
                  </span>
                </div>
                {error && (
                  <div className="mb-4 p-4 rounded-lg bg-destructive/10 border border-destructive/30 flex gap-3">
                    <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-destructive">{error}</p>
                  </div>
                )}
                <UploadZone
                  preview={preview}
                  onFileSelect={handleFileSelect}
                  onClear={handleClear}
                  onAnalyze={handleAnalyze}
                  isProcessing={isProcessing}
                />
              </motion.section>

              {/* Result column */}
              <motion.section
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="lg:col-span-2 space-y-6"
              >
                <div className="glass-card-elevated rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h3 className="font-semibold text-lg">Detection Result</h3>
                      <p className="text-xs text-muted-foreground">AI-generated analysis</p>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md bg-accent text-accent-foreground">
                      Step 2
                    </span>
                  </div>
                  {isProcessing ? <ResultSkeleton /> : result ? <ResultCard result={result} /> : <EmptyResult />}
                </div>
              </motion.section>
            </div>

            {/* History */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 glass-card-elevated rounded-3xl p-6 lg:p-8"
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-semibold text-lg">Recent Analyses</h3>
                  <p className="text-xs text-muted-foreground">Your last analyzed images</p>
                </div>
                {history.length > 0 && (
                  <span className="text-xs text-muted-foreground">{history.length} item{history.length !== 1 ? "s" : ""}</span>
                )}
              </div>
              <HistoryList items={history} />
            </motion.section>

            <footer className="mt-10 text-center text-xs text-muted-foreground pb-6">
              <p>Building Defect Detection System · Powered by TensorFlow & FastAPI</p>
            </footer>
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default Index;
