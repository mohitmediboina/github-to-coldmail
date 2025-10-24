import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Clock, TrendingUp } from "lucide-react";
import { SuggestedProject } from "@shared/schema";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface SuggestedProjectsSectionProps {
  projects: SuggestedProject[];
}

const difficultyColors = {
  Beginner: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20",
  Intermediate: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20",
  Advanced: "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20",
};

export function SuggestedProjectsSection({ projects }: SuggestedProjectsSectionProps) {
  return (
    <Card className="h-full border shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Lightbulb className="h-4 w-4 text-primary" />
          </div>
          <CardTitle className="text-xl font-heading" data-testid="text-suggested-title">
            Projects to Build
          </CardTitle>
        </div>
        <CardDescription>
          Strengthen your profile by building these projects to fill skill gaps
        </CardDescription>
      </CardHeader>
      <CardContent>
        {projects.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <TrendingUp className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>Great! You have all the required skills for this role.</p>
          </div>
        ) : (
          <Accordion type="single" collapsible className="space-y-2">
            {projects.map((project, index) => (
              <AccordionItem
                key={index}
                value={`project-${index}`}
                className="border rounded-lg px-4 hover-elevate"
                data-testid={`suggested-project-${index}`}
              >
                <AccordionTrigger className="hover:no-underline py-4">
                  <div className="flex items-start gap-3 text-left w-full">
                    <Lightbulb className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm mb-2">{project.title}</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge
                          variant="outline"
                          className={difficultyColors[project.difficulty]}
                        >
                          {project.difficulty}
                        </Badge>
                        <Badge variant="secondary" className="gap-1">
                          <Clock className="h-3 w-3" />
                          {project.estimatedTime}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-2 pb-4">
                  <div className="space-y-4 pl-8">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>

                    {/* Skills to Demonstrate */}
                    <div>
                      <h5 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                        Skills You'll Demonstrate
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {project.skillsToDemonstrate.map((skill, skillIndex) => (
                          <Badge
                            key={skillIndex}
                            variant="secondary"
                            className="text-xs"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Detailed Specs */}
                    {project.detailedSpecs && (
                      <div className="border-l-2 border-primary/30 pl-4 py-2 bg-muted/30 rounded-r">
                        <h5 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                          Implementation Guide
                        </h5>
                        <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
                          {project.detailedSpecs}
                        </p>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </CardContent>
    </Card>
  );
}
