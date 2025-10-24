import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Copy, Check } from "lucide-react";
import { EmailResult } from "@shared/schema";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface EmailSectionProps {
  email: EmailResult;
}

export function EmailSection({ email }: EmailSectionProps) {
  const [copiedSubject, setCopiedSubject] = useState(false);
  const [copiedBody, setCopiedBody] = useState(false);
  const { toast } = useToast();

  const copyToClipboard = async (text: string, type: "subject" | "body") => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "subject") {
        setCopiedSubject(true);
        setTimeout(() => setCopiedSubject(false), 2000);
      } else {
        setCopiedBody(true);
        setTimeout(() => setCopiedBody(false), 2000);
      }
      toast({
        title: "Copied!",
        description: `Email ${type} copied to clipboard`,
      });
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="h-full border shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Mail className="h-4 w-4 text-primary" />
          </div>
          <CardTitle className="text-xl font-heading" data-testid="text-email-title">
            Cold Email
          </CardTitle>
        </div>
        <CardDescription>
          Copy-pastable email to reach out to the hiring manager
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Email Subject */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Subject
            </label>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyToClipboard(email.subject, "subject")}
              className="h-8 gap-2"
              data-testid="button-copy-subject"
            >
              {copiedSubject ? (
                <>
                  <Check className="h-3 w-3" />
                  <span className="text-xs">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span className="text-xs hidden sm:inline">Copy</span>
                </>
              )}
            </Button>
          </div>
          <div className="p-4 rounded-lg bg-muted/50 border border-border">
            <p className="text-sm font-medium leading-relaxed" data-testid="text-email-subject">
              {email.subject}
            </p>
          </div>
        </div>

        {/* Email Body */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Body
            </label>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyToClipboard(email.body, "body")}
              className="h-8 gap-2"
              data-testid="button-copy-body"
            >
              {copiedBody ? (
                <>
                  <Check className="h-3 w-3" />
                  <span className="text-xs">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span className="text-xs hidden sm:inline">Copy</span>
                </>
              )}
            </Button>
          </div>
          <div className="p-4 rounded-lg bg-muted/50 border border-border max-h-96 overflow-y-auto">
            <p className="text-sm leading-relaxed whitespace-pre-wrap" data-testid="text-email-body">
              {email.body}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
