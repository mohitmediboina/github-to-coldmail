import { motion } from "framer-motion";
import { Loader2, Github, Mail, FileText, Lightbulb } from "lucide-react";
import { useState, useEffect } from "react";

const stages = [
  { icon: Github, label: "Fetching GitHub repositories...", duration: 2000 },
  { icon: FileText, label: "Analyzing your projects...", duration: 3000 },
  { icon: Mail, label: "Generating cold email...", duration: 2500 },
  { icon: Lightbulb, label: "Preparing resume improvements...", duration: 2000 },
];

export function LoadingState() {
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStage((prev) => (prev < stages.length - 1 ? prev + 1 : prev));
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full space-y-8 text-center"
      >
        {/* Spinner */}
        <div className="flex justify-center">
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="h-16 w-16 rounded-full border-4 border-primary/20 border-t-primary"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="h-8 w-8 text-primary" />
            </div>
          </div>
        </div>

        {/* Current Stage */}
        <div className="space-y-4">
          <motion.div
            key={currentStage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-3 text-foreground"
          >
            {(() => {
              const StageIcon = stages[currentStage].icon;
              return <StageIcon className="h-5 w-5 text-primary" />;
            })()}
            <span className="text-lg font-medium" data-testid="text-loading-stage">
              {stages[currentStage].label}
            </span>
          </motion.div>

          {/* Progress Bar */}
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${((currentStage + 1) / stages.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {/* Stage Counter */}
          <p className="text-sm text-muted-foreground">
            Step {currentStage + 1} of {stages.length}
          </p>
        </div>

        {/* All Stages */}
        <div className="grid grid-cols-2 gap-3 pt-4">
          {stages.map((stage, index) => {
            const StageIcon = stage.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0.4 }}
                animate={{
                  opacity: index <= currentStage ? 1 : 0.4,
                  scale: index === currentStage ? 1.05 : 1,
                }}
                className={`flex items-center gap-2 p-3 rounded-lg border ${
                  index <= currentStage ? "border-primary/50 bg-primary/5" : "border-border"
                }`}
              >
                <StageIcon className={`h-4 w-4 ${index <= currentStage ? "text-primary" : "text-muted-foreground"}`} />
                <span className={`text-xs ${index <= currentStage ? "text-foreground" : "text-muted-foreground"}`}>
                  {stage.label.split("...")[0]}
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
