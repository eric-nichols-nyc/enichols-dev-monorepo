import type { UIMessage } from "ai";
import type { ComponentProps } from "react";
import { Streamdown } from "streamdown";
import { twMerge } from "tailwind-merge";

type MessageProps = {
  data: UIMessage | { role: UIMessage["role"]; content: string };
  markdown?: ComponentProps<typeof Streamdown>;
};

export const Message = ({ data, markdown }: MessageProps) => (
  <div
    className={twMerge(
      "flex max-w-[80%] flex-col gap-2 rounded-xl px-4 py-2",
      data.role === "user"
        ? "self-end bg-foreground text-background"
        : "self-start bg-muted"
    )}
  >
    <Streamdown {...markdown}>
      {"content" in data
        ? data.content
        : data.parts
            .filter((part) => part.type === "text")
            .map((part) => part.text)
            .join("\n\n")}
    </Streamdown>
  </div>
);
