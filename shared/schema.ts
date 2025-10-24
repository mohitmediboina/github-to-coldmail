import { z } from "zod";

// Job Analysis Input Schema
export const jobAnalysisInputSchema = z.object({
  jobDescription: z.string().min(50, "Job description must be at least 50 characters"),
  companyName: z.string().min(2, "Company name is required"),
  currentResume: z.string().min(100, "Resume must be at least 100 characters"),
});

export type JobAnalysisInput = z.infer<typeof jobAnalysisInputSchema>;

// Email Result Schema
export const emailResultSchema = z.object({
  subject: z.string(),
  body: z.string(),
});

export type EmailResult = z.infer<typeof emailResultSchema>;

// GitHub Project Schema
export const githubProjectSchema = z.object({
  name: z.string(),
  url: z.string(),
  relevanceExplanation: z.string(),
  keySkills: z.array(z.string()),
});

export type GitHubProject = z.infer<typeof githubProjectSchema>;

// Resume Improvement Schema
export const resumeImprovementSchema = z.object({
  title: z.string(),
  description: z.string(),
  projectName: z.string().optional(),
  howToAdd: z.string().optional(),
});

export type ResumeImprovement = z.infer<typeof resumeImprovementSchema>;

// Suggested Project Schema
export const suggestedProjectSchema = z.object({
  title: z.string(),
  description: z.string(),
  skillsToDemonstrate: z.array(z.string()),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
  estimatedTime: z.string(),
  detailedSpecs: z.string().optional(),
});

export type SuggestedProject = z.infer<typeof suggestedProjectSchema>;

// Complete Job Analysis Result Schema
export const jobAnalysisResultSchema = z.object({
  email: emailResultSchema,
  resumeImprovements: z.array(resumeImprovementSchema),
  relevantProjects: z.array(githubProjectSchema),
  suggestedProjects: z.array(suggestedProjectSchema),
});

export type JobAnalysisResult = z.infer<typeof jobAnalysisResultSchema>;
