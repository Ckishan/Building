import { motion } from "framer-motion";
import { Sparkles, Zap, Shield, Layers, Github, Mail, ExternalLink } from "lucide-react";
import { AppSidebar } from "@/components/AppSidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen relative">
      {/* Background blobs */}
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
                <h1 className="text-lg lg:text-xl font-bold tracking-tight">About This Project</h1>
                <p className="hidden sm:block text-xs text-muted-foreground">Learn about our AI system</p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </header>

        {/* Main Content */}
        <main className="px-5 lg:px-8 py-12 max-w-4xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-12"
          >
            {/* Project Overview */}
            <motion.section variants={itemVariants} className="space-y-4">
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">
                Building <span className="gradient-text">Defect Detection</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                An advanced AI-powered system that automatically detects and classifies structural defects in building surfaces. Using state-of-the-art deep learning technology, we provide quick, accurate, and actionable insights for building maintenance and inspection.
              </p>
            </motion.section>

            {/* Problem & Solution */}
            <motion.section variants={itemVariants} className="grid md:grid-cols-2 gap-8">
              <div className="glass-card-elevated rounded-2xl p-6">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-destructive" />
                  The Problem
                </h3>
                <p className="text-muted-foreground">
                  Manual building inspections are time-consuming, costly, and rely on subjective human assessment. Small defects are often missed, leading to costly repairs later.
                </p>
              </div>
              <div className="glass-card-elevated rounded-2xl p-6">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-success" />
                  Our Solution
                </h3>
                <p className="text-muted-foreground">
                  Instant AI analysis with 98.2% accuracy. Upload images and get immediate defect detection, severity assessment, and remediation recommendations.
                </p>
              </div>
            </motion.section>

            {/* Technology Stack */}
            <motion.section variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold">Technology Stack</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { name: "EfficientNetB0", desc: "Pre-trained deep learning model", icon: Layers },
                  { name: "TensorFlow", desc: "Machine learning framework", icon: Sparkles },
                  { name: "FastAPI", desc: "High-performance backend API", icon: Zap },
                  { name: "React + TypeScript", desc: "Modern frontend with type safety", icon: Shield },
                ].map((tech, i) => {
                  const Icon = tech.icon;
                  return (
                    <motion.div
                      key={i}
                      variants={itemVariants}
                      className="glass-card rounded-xl p-4 hover:shadow-soft transition-smooth"
                    >
                      <div className="flex items-start gap-3">
                        <Icon className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <p className="font-semibold">{tech.name}</p>
                          <p className="text-sm text-muted-foreground">{tech.desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.section>

            {/* Capabilities */}
            <motion.section variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold">Defect Detection Capabilities</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "Structural Cracks", emoji: "🔨" },
                  { name: "Moisture Damage", emoji: "💧" },
                  { name: "Paint Deterioration", emoji: "🎨" },
                  { name: "Algae Growth", emoji: "🌱" },
                  { name: "Spalling", emoji: "📉" },
                  { name: "Surface Staining", emoji: "⚠️" },
                ].map((defect, i) => (
                  <motion.div
                    key={i}
                    variants={itemVariants}
                    className="glass-card rounded-xl p-4 text-center hover:shadow-soft transition-smooth"
                  >
                    <div className="text-3xl mb-2">{defect.emoji}</div>
                    <p className="font-semibold text-sm">{defect.name}</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Key Features */}
            <motion.section variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold">Key Features</h3>
              <div className="space-y-3">
                {[
                  { title: "Real-time Analysis", desc: "Get instant defect detection results in seconds" },
                  { title: "High Accuracy", desc: "98.2% accuracy with confidence scoring" },
                  { title: "Severity Assessment", desc: "Automatic classification of defect severity levels" },
                  { title: "Smart Recommendations", desc: "AI-generated actionable remediation steps" },
                  { title: "History Tracking", desc: "View and manage your analysis history" },
                  { title: "Dark Mode Support", desc: "Comfortable viewing in any lighting condition" },
                ].map((feature, i) => (
                  <motion.div key={i} variants={itemVariants} className="glass-card rounded-xl p-4 flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">{feature.title}</p>
                      <p className="text-sm text-muted-foreground">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Model Information */}
            <motion.section variants={itemVariants} className="glass-card-elevated rounded-2xl p-6 space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Model Information
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Architecture</p>
                  <p className="font-semibold text-base">EfficientNetB0 + Transfer Learning</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Accuracy</p>
                  <p className="font-semibold text-base">98.2%</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Avg. Inference Time</p>
                  <p className="font-semibold text-base">~320ms</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Training Dataset</p>
                  <p className="font-semibold text-base">10,000+ Images</p>
                </div>
              </div>
            </motion.section>

            {/* Contact & Links */}
            <motion.section variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold">Get in Touch</h3>
              <div className="glass-card rounded-xl p-6 space-y-4">
                <p className="text-muted-foreground">
                  Have questions or feedback about our system? We'd love to hear from you!
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Mail className="w-4 h-4" />
                    Email Support
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Github className="w-4 h-4" />
                    GitHub
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2">
                    <ExternalLink className="w-4 h-4" />
                    Documentation
                  </Button>
                </div>
              </div>
            </motion.section>

            {/* Footer */}
            <motion.footer variants={itemVariants} className="text-center text-xs text-muted-foreground pt-8 border-t border-border/30">
              <p>© 2026 Building Defect Detection System · Powered by TensorFlow & React</p>
              <p className="mt-2 text-xs">Advanced AI for structural analysis and maintenance</p>
            </motion.footer>
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default About;
