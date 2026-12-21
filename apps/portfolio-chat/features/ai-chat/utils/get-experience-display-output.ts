import { experience } from "@/data/experience";

export function getExperienceDisplayOutput() {
  return {
    experience,
    related: [
      "Show me some projects",
      "Tell me about yourself",
      "What's your tech stack?",
    ],
  };
}
