import type { Express } from "express";
import { createServer, type Server } from "http";
import { jobAnalysisInputSchema } from "@shared/schema";
import { fetchAllRepos, fetchRepoReadme } from "./github";
import { shortlistRelevantRepos, generateJobAnalysis } from "./gemini";

export async function registerRoutes(app: Express): Promise<Server> {
  // Job analysis endpoint
  app.post("/api/analyze", async (req, res) => {
    try {
      // Validate request body
      const validationResult = jobAnalysisInputSchema.safeParse(req.body);
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Invalid input",
          details: validationResult.error.errors,
        });
      }

      const { jobDescription, companyName, currentResume } =
        validationResult.data;

      console.log("Starting job analysis...");

      // Stage 1: Fetch all GitHub repositories
      console.log("Fetching GitHub repositories...");
      const allRepos = await fetchAllRepos();
      console.log(`Found ${allRepos.length} repositories`);

      if (allRepos.length === 0) {
        return res.status(200).json({
          email: {
            subject: `Application for position at ${companyName}`,
            body: `Dear Hiring Manager,\n\nI am writing to express my strong interest in the position at ${companyName}. While my GitHub profile is currently being developed, I bring valuable skills and experience as outlined in my resume.\n\nI would welcome the opportunity to discuss how my background aligns with your needs.\n\nBest regards`,
          },
          resumeImprovements: [
            {
              title: "Build a GitHub Portfolio",
              description:
                "Create public repositories showcasing your skills to strengthen your application.",
              howToAdd:
                "Add a 'Projects' section to your resume and link to your GitHub profile.",
            },
          ],
          relevantProjects: [],
          suggestedProjects: [
            {
              title: "Portfolio Project",
              description:
                "Build a project that demonstrates the key skills from the job description",
              skillsToDemonstrate: ["Coding", "Problem Solving", "Documentation"],
              difficulty: "Beginner" as const,
              estimatedTime: "1-2 weeks",
            },
          ],
        });
      }

      // Stage 2: Use Gemini to shortlist relevant repos
      console.log("Shortlisting relevant repositories...");
      const shortlistedNames = await shortlistRelevantRepos(
        allRepos,
        jobDescription,
      );
      console.log(`Shortlisted repositories:`, shortlistedNames);

      // Stage 3: Fetch READMEs for shortlisted repos
      console.log("Fetching READMEs for shortlisted repos...");
      const shortlistedReposWithReadmes = await Promise.all(
        shortlistedNames.map(async (repoName) => {
          const repo = allRepos.find((r) => r.name === repoName);
          if (!repo) return null;

          const [owner, ...rest] = repo.fullName.split("/");
          const repoNamePart = rest.join("/");

          const readme = await fetchRepoReadme(owner, repoNamePart);

          return {
            name: repo.name,
            url: repo.url,
            readme,
          };
        }),
      );

      const validRepos = shortlistedReposWithReadmes.filter(
        (r): r is NonNullable<typeof r> => r !== null,
      );

      // Stage 4: Generate complete analysis with Gemini
      console.log("Generating job analysis with Gemini...");
      const result = await generateJobAnalysis(
        jobDescription,
        companyName,
        currentResume,
        validRepos,
      );

      console.log("Analysis complete!");
      res.json(result);
    } catch (error) {
      console.error("Error in /api/analyze:", error);
      res.status(500).json({
        error: "Failed to analyze job application",
        message: error instanceof Error ? error.message : "Unknown error",
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
