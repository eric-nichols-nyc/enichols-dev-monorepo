import { tool } from "@repo/ai";
import { z } from "zod";
import { getExperienceDisplayOutput } from "@/features/ai-chat/utils/get-experience-display-output";

export const showExperienceTool = tool({
  description:
    "Display work experience. Use when user asks about experience, jobs, career, or roles.",
  // biome-ignore lint/suspicious/noExplicitAny: Zod version mismatch with @repo/ai
  inputSchema: z.object({}) as any,
  execute: async () => getExperienceDisplayOutput(),
});
