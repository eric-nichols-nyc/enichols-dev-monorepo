"use client";

import { BriefcaseBusiness, FolderOpen, UserRound } from "lucide-react";
import { Button } from "@repo/design-system/components/ui/button";

const suggestions = [
  { title: "Explore my work", message: "Show me some projects", icon: FolderOpen },
  { title: "Meet the person", message: "Tell me about yourself", icon: UserRound },
  { title: "My experience", message: "What's your experience", icon: BriefcaseBusiness },
];

type SuggestionsProps = {
  disabled?: boolean;
  onSuggestionClick: (suggestion: string) => void;
};

export function Suggestions({ disabled, onSuggestionClick }: SuggestionsProps) {
  return (
    <section
      aria-label="Ask me more"
      className="grid grid-cols-3 gap-1.5 sm:gap-2"
    >
      {suggestions.map(({ title, message, icon: Icon }) => (
        <Button
          className="h-auto min-h-9 min-w-0 touch-manipulation gap-1.5 whitespace-normal rounded-full border-border! bg-card! px-1! text-balance text-xs min-[480px]:text-[13px] font-medium hover:border-primary/50! hover:bg-secondary! focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
          disabled={disabled}
          key={title}
          onClick={() => onSuggestionClick(message)}
          type="button"
          variant="outline"
        >
          <Icon aria-hidden="true" className="hidden size-4 text-primary min-[480px]:block" />
          {title}
        </Button>
      ))}
    </section>
  );
}
