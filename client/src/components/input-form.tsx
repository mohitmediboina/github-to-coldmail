import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { jobAnalysisInputSchema, JobAnalysisInput } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Building2, FileText, User } from "lucide-react";

interface InputFormProps {
  onSubmit: (data: JobAnalysisInput) => void;
  isLoading: boolean;
}

export function InputForm({ onSubmit, isLoading }: InputFormProps) {
  const form = useForm<JobAnalysisInput>({
    resolver: zodResolver(jobAnalysisInputSchema),
    defaultValues: {
      jobDescription: "",
      companyName: "",
      currentResume: "",
    },
  });

  return (
    <Card className="max-w-2xl mx-auto border shadow-sm">
      <CardHeader className="space-y-1 pb-6">
        <CardTitle className="text-2xl font-heading" data-testid="text-form-title">
          Enter Your Details
        </CardTitle>
        <CardDescription className="text-base">
          Provide the job details and your resume to get personalized application materials
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="companyName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2 text-sm font-medium">
                    <Building2 className="h-4 w-4" />
                    Company Name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Google, Microsoft, Startup Inc."
                      {...field}
                      className="h-12"
                      data-testid="input-company"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="jobDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2 text-sm font-medium">
                    <FileText className="h-4 w-4" />
                    Job Description
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste the full job description here..."
                      className="resize-none h-32 leading-relaxed"
                      {...field}
                      data-testid="input-job-description"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="currentResume"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="flex items-center gap-2 text-sm font-medium">
                    <User className="h-4 w-4" />
                    Your Current Resume
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste your resume text here..."
                      className="resize-none h-48 leading-relaxed"
                      {...field}
                      data-testid="input-resume"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full h-12 text-base font-semibold"
              disabled={isLoading}
              data-testid="button-analyze"
            >
              {isLoading ? "Analyzing..." : "Generate Application Materials"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
