"use client";

import { useEffect, useRef, useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Lightbulb, Loader2, ListOrdered } from "lucide-react";

import { getAITipsAction, type FormState } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "../ui/label";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        "Get Tips"
      )}
    </Button>
  );
}

export function AiTips() {
  const initialState: FormState = { message: "" };
  const [state, formAction] = useActionState(getAITipsAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && state.message !== "success") {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: state.message,
      });
    }
    if (state.message === "success") {
      formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <section id="ai-tips" className="py-12 md:py-24 bg-card">
      <div className="container">
        <div className="text-center">
          <Lightbulb className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-4 font-headline text-3xl md:text-4xl font-bold text-primary">
            AI-Powered Health Tips
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Curious about a specific condition or want general advice? Enter a topic below to get instant, AI-generated chiropractic tips.
          </p>
        </div>

        <div className="mt-12 max-w-xl mx-auto">
          <form ref={formRef} action={formAction} className="grid gap-4">
            <div>
              <Label htmlFor="topic" className="sr-only">Topic</Label>
              <Input
                id="topic"
                name="topic"
                type="text"
                placeholder="e.g., 'lower back pain', 'neck stiffness', 'desk ergonomics'"
                defaultValue={state.fields?.topic}
                aria-describedby="topic-error"
              />
              {state.issues && (
                <p id="topic-error" className="text-sm text-destructive mt-1">{state.issues.join(', ')}</p>
              )}
            </div>
            <SubmitButton />
          </form>

          {state.tips && state.tips.length > 0 && (
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ListOrdered className="h-6 w-6 text-primary" />
                  Your Generated Tips
                </CardTitle>
                <CardDescription>
                  Here are some AI-generated tips. Remember to consult with a professional for personalized medical advice.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 list-disc pl-5 text-muted-foreground">
                  {state.tips.map((tip, index) => (
                    <li key={index} className="text-base">{tip}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
