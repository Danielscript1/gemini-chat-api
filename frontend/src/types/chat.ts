import type { ReactNode } from "react";

export type ChatLayoutProps = {
  children: ReactNode;
  showInput?: boolean;
  onSendMessage?: (message: string) => void;
};
