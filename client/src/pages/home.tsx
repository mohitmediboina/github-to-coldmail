import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Github, Mail, Lightbulb, FileText, Sparkles } from "lucide-react";
import { JobAnalysisInput, JobAnalysisResult } from "@shared/schema";
import { InputForm } from "@/components/input-form";
import { LoadingState } from "@/components/loading-state";
import { ResultsDisplay } from "@/components/results-display";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState<JobAnalysisResult | null>(null);
  const [showResults, setShowResults] = useState(false);
  const { toast } = useToast();

  const analysisMutation = useMutation({
    mutationFn: async (data: JobAnalysisInput) => {
      console.log("Starting analysis...", data);
      const result = await apiRequest<JobAnalysisResult>("POST", "/api/analyze", data);
      console.log("Analysis complete:", result);
      return result;
    },
    onSuccess: (data) => {
      console.log("Setting results...");
      setAnalysisResult(data);
      setShowResults(true);
      toast({
        title: "Analysis Complete!",
        description: "Your application materials are ready.",
      });
    },
    onError: (error: any) => {
      console.error("Analysis failed:", error);
      const errorMessage = error?.message || "Failed to analyze job application. Please try again.";
      toast({
        title: "Analysis Failed",
        description: errorMessage,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (data: JobAnalysisInput) => {
    setShowResults(false);
    analysisMutation.mutate(data);
  };

  const handleReset = () => {
    setShowResults(false);
    setAnalysisResult(null);
    analysisMutation.reset();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b h-16 flex items-center px-4 md:px-6 lg:px-8 sticky top-0 bg-background/95 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
              <Briefcase className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-lg font-bold font-heading tracking-tight" data-testid="text-app-title">
              Job Assistant
            </h1>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover-elevate px-3 py-1.5 rounded-md"
            data-testid="link-github"
          >
            <Github className="h-4 w-4" />
            <span className="hidden sm:inline">Connected</span>
          </a>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {!analysisMutation.isPending && !showResults && (
          <motion.div
            key="hero-and-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* Hero Section */}
            <section className="py-12 md:py-20 px-4 md:px-6 lg:px-8">
              <div className="max-w-4xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-4xl md:text-5xl font-bold font-heading tracking-tight mb-4" data-testid="text-hero-title">
                    Land Your Dream Job with AI
                  </h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
                    Generate personalized cold emails, discover which GitHub projects showcase your skills best, 
                    and get expert resume improvements—all tailored to your target role.
                  </p>
                </motion.div>

                {/* Workflow Diagram */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
                >
                  <div className="flex items-center gap-2 text-sm">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-medium">Input Details</span>
                  </div>
                  <div className="hidden sm:block text-muted-foreground">→</div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Sparkles className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-medium">AI Analysis</span>
                  </div>
                  <div className="hidden sm:block text-muted-foreground">→</div>
                  <div className="flex items-center gap-2 text-sm">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <span className="font-medium">Results</span>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Input Form Section */}
            <section className="py-12 px-4 md:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <InputForm onSubmit={handleSubmit} isLoading={analysisMutation.isPending} />
              </motion.div>
            </section>
          </motion.div>
        )}

        {analysisMutation.isPending && (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LoadingState />
          </motion.div>
        )}

        {showResults && analysisResult && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ResultsDisplay result={analysisResult} onReset={handleReset} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="py-8 px-4 md:px-6 lg:px-8 border-t mt-20">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>Powered by Gemini AI and GitHub Integration</p>
        </div>
      </footer>
    </div>
  );
}
