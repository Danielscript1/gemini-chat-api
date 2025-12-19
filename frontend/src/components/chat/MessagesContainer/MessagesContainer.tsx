import { useEffect, useRef } from "react";
import type { MessagesContainerProps } from "./MessagesContainer.types";

export function MessagesContainer({ children }: MessagesContainerProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = (smooth = true) => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ 
        behavior: smooth ? "smooth" : "auto",
        block: "end"
      });
    }
  };

  useEffect(() => {
    scrollToBottom(true);
  }, [children]);

  return (
    <div ref={containerRef} className="flex flex-col h-full">
      <div className="flex-1 space-y-3 pb-4">
        {children}
      </div>
      <div ref={messagesEndRef} className="h-0" />
    </div>
  );
}

