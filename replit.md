# Job Application Assistant

An AI-powered web application that helps job seekers create personalized application materials by analyzing their GitHub profile and resume against job descriptions.

## Overview

This application uses Gemini AI and GitHub integration to:
- Generate personalized cold emails with compelling subjects and body content
- Analyze GitHub repositories to identify the most relevant projects for a job
- Provide specific resume improvements based on actual project work
- Suggest new projects to build when skill gaps are identified

## Features

### Two-Stage GitHub Analysis
1. **Repository Discovery**: Fetches all repositories from the connected GitHub account
2. **AI-Powered Shortlisting**: Uses Gemini to identify 3-5 most relevant repos based on job requirements
3. **Deep Dive Analysis**: Retrieves README files for shortlisted repositories
4. **Comprehensive Insights**: Generates tailored recommendations based on actual project content

### Structured AI Output
- Gemini AI configured with structured JSON schemas for consistent, reliable results
- All outputs validated against TypeScript schemas for type safety
- Proper error handling and fallbacks for edge cases

### Beautiful, Professional UI
- Clean, modern design using Inter and Space Grotesk fonts
- Smooth Framer Motion animations for section transitions
- Loading states with progress indicators
- Copy-to-clipboard functionality for email content
- Fully responsive design for all devices

## Technical Architecture

### Frontend
- **Framework**: React with TypeScript
- **Routing**: Wouter
- **State Management**: TanStack Query (React Query)
- **Forms**: React Hook Form with Zod validation
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS with custom design tokens
- **Components**: Shadcn UI component library

### Backend
- **Server**: Express.js
- **AI Integration**: Google Gemini 2.5 Pro/Flash models
- **GitHub Integration**: Octokit REST API
- **Validation**: Zod schemas
- **Storage**: In-memory (MemStorage)

## API Endpoints

### POST /api/analyze
Analyzes a job application and generates comprehensive materials.

**Request Body**:
```json
{
  "jobDescription": "string (min 50 chars)",
  "companyName": "string (min 2 chars)",
  "currentResume": "string (min 100 chars)"
}
```

**Response**:
```json
{
  "email": {
    "subject": "string",
    "body": "string"
  },
  "resumeImprovements": [
    {
      "title": "string",
      "description": "string",
      "projectName": "string (optional)",
      "howToAdd": "string (optional)"
    }
  ],
  "relevantProjects": [
    {
      "name": "string",
      "url": "string",
      "relevanceExplanation": "string",
      "keySkills": ["string"]
    }
  ],
  "suggestedProjects": [
    {
      "title": "string",
      "description": "string",
      "skillsToDemonstrate": ["string"],
      "difficulty": "Beginner" | "Intermediate" | "Advanced",
      "estimatedTime": "string",
      "detailedSpecs": "string (optional)"
    }
  ]
}
```

## Environment Variables

Required secrets (configured in Replit Secrets):
- `GEMINI_API_KEY`: Google Gemini API key
- `SESSION_SECRET`: Express session secret

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/           # Page components
│   │   ├── lib/             # Utilities and client config
│   │   └── index.css        # Global styles
├── server/
│   ├── routes.ts            # API endpoints
│   ├── gemini.ts            # Gemini AI integration
│   ├── github.ts            # GitHub API integration
│   └── storage.ts           # In-memory storage
├── shared/
│   └── schema.ts            # Shared TypeScript types and Zod schemas
└── design_guidelines.md     # UI/UX design system
```

## Development

The application runs on port 5000 with:
- Express server for backend API
- Vite dev server for frontend with HMR
- TypeScript for type safety
- Hot module reloading for rapid development

## Recent Changes

### 2024-10-24
- Initial implementation of job application assistant
- Configured Gemini AI with structured JSON output
- Implemented two-stage GitHub repository analysis
- Created beautiful, responsive UI with Framer Motion animations
- Fixed Gemini SDK integration issues
- Added safety checks for optional result fields

## User Journey

1. **Input**: User provides job description, company name, and current resume
2. **Analysis**: System fetches GitHub repos, uses AI to shortlist relevant ones
3. **Processing**: Gemini analyzes shortlisted repos and generates comprehensive materials
4. **Results**: User receives:
   - Copy-pastable cold email (subject + body)
   - Specific resume improvements with implementation guidance
   - Analysis of most relevant GitHub projects
   - Suggested projects to fill skill gaps (if any)

## Design Philosophy

- **Clarity over decoration**: Information-dense but scannable interface
- **Progressive disclosure**: Step-by-step guidance through the process
- **Professional credibility**: Design inspires trust in AI-generated content
- **Action-oriented**: Make copying and using results effortless
