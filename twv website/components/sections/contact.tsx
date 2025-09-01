
"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { submitContactForm, type ContactState } from "@/app/actions";
import { ArrowRight, Loader2 } from "lucide-react";
import { FloatingIcons } from "../floating-icons";

const initialState: ContactState = {
  message: null,
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      {pending ? "Sending..." : "Begin Your Journey"}
      {!pending && <ArrowRight className="ml-2 h-4 w-4" />}
    </Button>
  );
}

export function Contact() {
  const [state, formAction] = useActionState(submitContactForm, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      if (state.errors && Object.keys(state.errors).length > 0) {
        toast({
            title: "Something went wrong",
            description: state.message,
            variant: "destructive",
        });
      } else {
        toast({
          title: "Success!",
          description: state.message,
        });
        formRef.current?.reset();
      }
    }
  }, [state, toast]);

  return (
    <section id="contact" className="py-20 sm:py-32 relative overflow-hidden">
      <FloatingIcons />
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-md">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Let's Design Your Next Adventure</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Your unforgettable journey is just a conversation away. Share your vision with us, and our travel architects will bring it to life. For instant inquiries, our AI assistant is available to help 24/7.
            </p>
          </div>
          <Card className="moving-border">
            <CardHeader>
              <CardTitle>Connect With a Travel Specialist</CardTitle>
              <CardDescription>This is the first step towards a perfectly planned escape. It's complimentary and without obligation.</CardDescription>
            </CardHeader>
            <CardContent>
              <form ref={formRef} action={formAction} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" placeholder="Your Name" required />
                  {state.errors?.name && <p className="text-sm font-medium text-destructive mt-1">{state.errors.name[0]}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="your@email.com" required />
                  {state.errors?.email && <p className="text-sm font-medium text-destructive mt-1">{state.errors.email[0]}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="mobile">Mobile Number</Label>
                  <Input id="mobile" name="mobile" type="tel" placeholder="+1 (555) 123-4567" required />
                  {state.errors?.mobile && <p className="text-sm font-medium text-destructive mt-1">{state.errors.mobile[0]}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Your Dream Trip</Label>
                  <Textarea id="message" name="message" placeholder="Tell us about the destinations, experiences, and style of travel you're dreaming of..." required rows={5}/>
                  {state.errors?.message && <p className="text-sm font-medium text-destructive mt-1">{state.errors.message[0]}</p>}
                </div>
                <SubmitButton />
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
