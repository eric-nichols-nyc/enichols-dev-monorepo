"use client";

import { useRef, useState } from "react";
import {
  PromptInput,
  type PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@repo/design-system/components/ai-elements/prompt-input";
import { cn } from "@repo/design-system/lib/utils";
import { usePortfolioChat } from "@/contexts/chat-context";
import type { Project } from "@/data/projects";
import { DetailOverlay } from "@/features/project-details/components/detail-overlay";
import { ProjectDetail } from "@/features/project-details/components/project-detail";
import type { AdminNavLink } from "@/features/project-publisher/lib/get-admin-nav-link";
import { PortfolioHeader } from "@/features/chat-ui/components/portfolio-header";
import { Suggestions } from "@/features/chat-ui/components/suggestions";
import { Messages } from "@/features/chat-ui/components/messages";

export type ChatProps = {
  adminNavLink?: AdminNavLink | null;
  embedded?: boolean;
};

export function Chat({ adminNavLink = null, embedded }: ChatProps) {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { error, messages, sendMessage, status } = usePortfolioChat();

  const handleSubmit = (message: PromptInputMessage) => {
    if (!message.text?.trim()) {
      return;
    }
    sendMessage(message);
    setText("");
  };

  const handleSuggestionClick = (suggestion: string) => {
    if (suggestion === "Experience") {
      sendMessage({ text: "Show my work experience", files: [] });
    } else {
      sendMessage({ text: suggestion, files: [] });
    }
    setText("");
    inputRef.current?.focus({ preventScroll: true });
  };

  const handleClose = () => setSelectedProject(null);

  return (
    <div
      className={`overscroll-behavior-contain relative flex min-h-0 flex-col overflow-hidden ${embedded ? "h-full flex-1 bg-transparent" : "h-dvh bg-muted/20"}`}
    >
      {!embedded && (
        <DetailOverlay
          onClose={handleClose}
          open={selectedProject !== null}
          title={selectedProject?.title ?? "Project"}
        >
          {selectedProject && <ProjectDetail project={selectedProject} />}
        </DetailOverlay>
      )}
      {!embedded && <PortfolioHeader adminNavLink={adminNavLink} />}
      <div
        className="chat-messages-container min-h-0 flex-1 overflow-hidden border-x border-b border-border"
        data-testid="chat-messages-container"
      >
        <Messages
          error={error}
          messages={messages}
          onProjectSelect={setSelectedProject}
          onSuggestionClick={handleSuggestionClick}
          showPortfolioIntro={!embedded}
          status={status}
        />
      </div>

      <footer className="sticky bottom-0 z-10 shrink-0 border-t border-border bg-app px-3 py-2.5">
        <div className="chat-column flex flex-col gap-2">
          {!embedded && (
            <Suggestions
              disabled={status === "submitted" || status === "streaming"}
              onSuggestionClick={handleSuggestionClick}
            />
          )}
          <PromptInput globalDrop multiple onSubmit={handleSubmit}>
            <PromptInputTextarea
              aria-label="Type a message"
              className={cn(
                "min-h-12 max-h-[min(9rem,25dvh)] py-3 leading-6",
                // Leave the caret clear of the Next.js dev badge on phones.
                process.env.NODE_ENV === "development" && "max-md:pl-12"
              )}
              ref={inputRef}
              rows={1}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type a message…"
              value={text}
            />
            <PromptInputSubmit
              className="mr-2"
              disabled={!text.trim() || status === "submitted"}
              status={status}
            />
          </PromptInput>
        </div>
      </footer>
    </div>
  );
}
