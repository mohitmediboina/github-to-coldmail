import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, CheckCircle2, ArrowRight } from "lucide-react";
import { ResumeImprovement } from "@shared/schema";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface ResumeImprovementsSectionProps {
  improvements: ResumeImprovement[];
}

export function ResumeImprovementsSection({ improvements }: ResumeImprovementsSectionProps) {
  return (
    <Card className="h-full border shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <FileText className="h-4 w-4 text-primary" />
          </div>
          <CardTitle className="text-xl font-heading" data-testid="text-improvements-title">
            Resume Improvements
          </CardTitle>
        </div>
        <CardDescription>
          Add these achievements and experiences to strengthen your resume
        </CardDescription>
      </CardHeader>
      <CardContent>
        {improvements.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>No specific improvements needed. Your resume looks great!</p>
          </div>
        ) : (
          <Accordion type="single" collapsible className="space-y-2">
            {improvements.map((improvement, index) => (
              <AccordionItem
                key={index}
                value={`improvement-${index}`}
                className="border rounded-lg px-4 hover-elevate"
                data-testid={`improvement-${index}`}
              >
                <AccordionTrigger className="hover:no-underline py-4">
                  <div className="flex items-start gap-3 text-left">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm mb-1">{improvement.title}</h4>
                      {improvement.projectName && (
                        <Badge variant="secondary" className="text-xs">
                          From: {improvement.projectName}
                        </Badge>
                      )}
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-2 pb-4">
                  <div className="space-y-3 pl-8">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {improvement.description}
                    </p>
                    {improvement.howToAdd && (
                      <div className="border-l-2 border-primary/30 pl-4 py-2 bg-muted/30 rounded-r">
                        <div className="flex items-center gap-2 mb-2">
                          <ArrowRight className="h-3 w-3 text-primary" />
                          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                            How to Add
                          </span>
                        </div>
                        <p className="text-sm text-foreground leading-relaxed">
                          {improvement.howToAdd}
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
