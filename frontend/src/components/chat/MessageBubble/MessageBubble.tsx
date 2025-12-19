import { MESSAGE_BUBBLE_CONFIG } from "./MessageBubble.const";
import type { MessageBubbleProps } from "./MessageBubble.types";

export function MessageBubble({ message, isMe = false }: MessageBubbleProps) {
  return (
    <div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
      <div
        className={`${MESSAGE_BUBBLE_CONFIG.maxWidth} ${MESSAGE_BUBBLE_CONFIG.spacing.padding} rounded-2xl text-sm font-sans !mb-1.5 !p-2
          ${
            isMe
              ? "bg-[var(--color-message-own)] text-white rounded-br-md"
              : "bg-[var(--color-message-other)] text-[var(--color-text-primary)] border border-[var(--color-border)] rounded-bl-md shadow-sm"
          }
        `}
      >
        {message}
      </div>
    </div>
  );
}

