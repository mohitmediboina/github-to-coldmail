import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, Code2 } from "lucide-react";
import { GitHubProject } from "@shared/schema";

interface GitHubProjectsSectionProps {
  projects: GitHubProject[];
}

export function GitHubProjectsSection({ projects }: GitHubProjectsSectionProps) {
  return (
    <Card className="h-full border shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Github className="h-4 w-4 text-primary" />
          </div>
          <CardTitle className="text-xl font-heading" data-testid="text-projects-title">
            Relevant GitHub Projects
          </CardTitle>
        </div>
        <CardDescription>
          Your best projects that match this job description
        </CardDescription>
      </CardHeader>
      <CardContent>
        {projects.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Code2 className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No matching projects found in your GitHub profile</p>
          </div>
        ) : (
          <div className="space-y-4">
            {projects.map((project, index) => (
              <div
                key={index}
                className="p-4 rounded-lg border hover-elevate transition-all"
                data-testid={`project-${index}`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1">
                    <h4 className="font-semibold text-base mb-1 font-heading flex items-center gap-2">
                      <Github className="h-4 w-4" />
                      {project.name}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                      {project.relevanceExplanation}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    asChild
                    className="flex-shrink-0"
                    data-testid={`button-view-project-${index}`}
                  >
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gap-1"
                    >
                      <ExternalLink className="h-3 w-3" />
                      <span className="hidden sm:inline text-xs">View</span>
                    </a>
                  </Button>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {project.keySkills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="secondary"
                      className="text-xs"
                      data-testid={`skill-${index}-${skillIndex}`}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
