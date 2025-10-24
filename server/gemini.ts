import { GoogleGenAI } from "@google/genai";
import { JobAnalysisResult } from "@shared/schema";

// DON'T DELETE THIS COMMENT
// Follow these instructions when using this blueprint:
// - Note that the newest Gemini model series is "gemini-2.5-flash" or gemini-2.5-pro"
//   - do not change this unless explicitly requested by the user

// This API key is from Gemini Developer API Key, not vertex AI API Key
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

interface GitHubRepo {
  name: string;
  description: string | null;
  url: string;
}

// Stage 1: Shortlist relevant repositories based on job description
export async function shortlistRelevantRepos(
  repos: GitHubRepo[],
  jobDescription: string,
): Promise<string[]> {
  const repoList = repos
    .map((repo) => `- ${repo.name}: ${repo.description || "No description"}`)
    .join("\n");

  const prompt = `You are an expert career advisor. Given a job description and a list of GitHub repositories, identify the top 3-5 most relevant repositories that demonstrate skills needed for this job.

Job Description:
${jobDescription}

GitHub Repositories:
${repoList}

Return ONLY a JSON array of repository names (strings) that are most relevant. Example: ["repo1", "repo2", "repo3"]

Focus on:
- Technical skills mentioned in the JD
- Domain knowledge alignment
- Project complexity and relevance
- Technologies used`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "array",
          items: { type: "string" },
        },
      },
      contents: prompt,
    });

    const rawJson = response.text;
    if (rawJson) {
      const shortlistedNames: string[] = JSON.parse(rawJson);
      console.log("Shortlisted repos:", shortlistedNames);
      return shortlistedNames;
    }
    return [];
  } catch (error) {
    console.error("Error shortlisting repos:", error);
    return [];
  }
}

// Stage 2: Generate complete job analysis with structured JSON output
export async function generateJobAnalysis(
  jobDescription: string,
  companyName: string,
  resume: string,
  shortlistedRepos: Array<{ name: string; url: string; readme: string }>,
): Promise<JobAnalysisResult> {
  const reposContext = shortlistedRepos
    .map(
      (repo) =>
        `Repository: ${repo.name}
URL: ${repo.url}
README Content:
${repo.readme.substring(0, 3000)}
---`,
    )
    .join("\n\n");

  const systemPrompt = `You are an expert career advisor and technical recruiter. Generate comprehensive job application materials based on the candidate's information.

IMPORTANT: You must respond with valid JSON matching this exact schema:
{
  "email": {
    "subject": "string - compelling email subject line",
    "body": "string - professional cold email body with proper formatting and line breaks"
  },
  "resumeImprovements": [
    {
      "title": "string - brief title of the improvement",
      "description": "string - detailed explanation",
      "projectName": "string - optional, which GitHub project this relates to",
      "howToAdd": "string - optional, specific guidance on how to add this to resume"
    }
  ],
  "relevantProjects": [
    {
      "name": "string - project name",
      "url": "string - GitHub URL",
      "relevanceExplanation": "string - why this project is relevant (2-3 sentences)",
      "keySkills": ["string array - 3-5 key skills demonstrated"]
    }
  ],
  "suggestedProjects": [
    {
      "title": "string - project title",
      "description": "string - what the project should do",
      "skillsToDemonstrate": ["string array - skills this would show"],
      "difficulty": "Beginner" | "Intermediate" | "Advanced",
      "estimatedTime": "string - e.g., '2-3 weeks'",
      "detailedSpecs": "string - optional, implementation details"
    }
  ]
}`;

  const userPrompt = `Company: ${companyName}

Job Description:
${jobDescription}

Candidate's Resume:
${resume}

Candidate's GitHub Projects:
${reposContext || "No relevant projects found"}

Generate:
1. A personalized cold email (subject + body) to reach out to the hiring manager
2. Specific resume improvements based on the candidate's GitHub projects
3. Analysis of which GitHub projects are most relevant and why
4. Suggested projects to build if there are skill gaps

Be specific, actionable, and professional. The email should be copy-pastable.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            email: {
              type: "object",
              properties: {
                subject: { type: "string" },
                body: { type: "string" },
              },
              required: ["subject", "body"],
            },
            resumeImprovements: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  description: { type: "string" },
                  projectName: { type: "string" },
                  howToAdd: { type: "string" },
                },
                required: ["title", "description"],
              },
            },
            relevantProjects: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  url: { type: "string" },
                  relevanceExplanation: { type: "string" },
                  keySkills: {
                    type: "array",
                    items: { type: "string" },
                  },
                },
                required: ["name", "url", "relevanceExplanation", "keySkills"],
              },
            },
            suggestedProjects: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  description: { type: "string" },
                  skillsToDemonstrate: {
                    type: "array",
                    items: { type: "string" },
                  },
                  difficulty: {
                    type: "string",
                    enum: ["Beginner", "Intermediate", "Advanced"],
                  },
                  estimatedTime: { type: "string" },
                  detailedSpecs: { type: "string" },
                },
                required: [
                  "title",
                  "description",
                  "skillsToDemonstrate",
                  "difficulty",
                  "estimatedTime",
                ],
              },
            },
          },
          required: [
            "email",
            "resumeImprovements",
            "relevantProjects",
            "suggestedProjects",
          ],
        },
      },
      contents: userPrompt,
    });

    const rawJson = response.text;
    console.log("Gemini Response:", rawJson?.substring(0, 500));

    if (rawJson) {
      const analysisResult: JobAnalysisResult = JSON.parse(rawJson);
      return analysisResult;
    } else {
      throw new Error("Empty response from Gemini");
    }
  } catch (error) {
    console.error("Error generating job analysis:", error);
    throw new Error(`Failed to generate analysis: ${error}`);
  }
}
