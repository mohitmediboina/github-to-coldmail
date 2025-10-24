import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { JobAnalysisResult } from "@shared/schema";
import { EmailSection } from "@/components/email-section";
import { ResumeImprovementsSection } from "@/components/resume-improvements-section";
import { GitHubProjectsSection } from "@/components/github-projects-section";
import { SuggestedProjectsSection } from "@/components/suggested-projects-section";

interface ResultsDisplayProps {
  result: JobAnalysisResult;
  onReset: () => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function ResultsDisplay({ result, onReset }: ResultsDisplayProps) {
  return (
    <div className="py-12 px-4 md:px-6 lg:px-8 min-h-[calc(100vh-4rem)]">
      <div className="max-w-7xl mx-auto">
        {/* Header with Back Button */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-heading tracking-tight mb-2" data-testid="text-results-title">
              Your Application Materials
            </h2>
            <p className="text-muted-foreground">
              Review and use these AI-generated materials for your job application
            </p>
          </div>
          <Button
            variant="outline"
            onClick={onReset}
            className="gap-2"
            data-testid="button-new-analysis"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">New Analysis</span>
          </Button>
        </motion.div>

        {/* Results Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-6 lg:grid-cols-2"
        >
          {/* Email Section - Full width on mobile, left column on desktop */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <EmailSection email={result.email} />
          </motion.div>

          {/* Resume Improvements - Full width on mobile, right column on desktop */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <ResumeImprovementsSection improvements={result.resumeImprovements} />
          </motion.div>

          {/* GitHub Projects - Full width on mobile, left column on desktop */}
          <motion.div variants={itemVariants} className="lg:col-span-1">
            <GitHubProjectsSection projects={result.relevantProjects} />
          </motion.div>

          {/* Suggested Projects - Full width on mobile, right column on desktop */}
          {result.suggestedProjects && result.suggestedProjects.length > 0 && (
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <SuggestedProjectsSection projects={result.suggestedProjects} />
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
