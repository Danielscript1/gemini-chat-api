import { useState } from "react";
import { IoSend } from "react-icons/io5";
import { CHAT_INPUT_CONFIG } from "./ChatInput.const";
import type { ChatInputProps } from "./ChatInput.types";

export function ChatInput({ onSendMessage }: ChatInputProps) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage?.(message.trim());
      setMessage("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 items-center">
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={CHAT_INPUT_CONFIG.placeholder}
        className="flex-1 border border-[var(--color-border)] rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)]"
      />
      <button
        type="submit"
        disabled={!message.trim()}
        className="bg-[var(--color-primary)] text-white p-3 rounded-2xl hover:bg-[var(--color-primary-hover)] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg flex items-center justify-center"
      >
        <IoSend className="w-5 h-5" />
      </button>
    </form>
  );
}

