"use client";

import type { Project } from "@/data/projects";
import { LandingPage } from "@/features/landing-page/components/landing-page";

type WelcomeMessageProps = {
  onProjectSelect: (project: Project) => void;
};

/** A visual introduction, deliberately separate from the AI message history. */
export function WelcomeMessage({ onProjectSelect }: WelcomeMessageProps) {
  return (
    <section
      aria-label="Welcome"
      className="w-full"
      data-testid="chat-welcome-message"
    >
      <LandingPage onProjectSelect={onProjectSelect} />
    </section>
  );
}
