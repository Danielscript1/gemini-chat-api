import { Logo } from "@/components/Logo";
import { Profile } from "@/components/Profile";
import { Typography } from "@/components/Typography";
import { useChatHeader } from "./useChatHeader";

export function ChatHeader() {
  const { userName } = useChatHeader();

  return (
    <header className="flex justify-between items-center !px-6 h-20 bg-[var(--color-background)] border-b border-[var(--color-border)] px-4 font-semibold text-[var(--color-text-primary)]">
      <Logo/>
      <Typography type="p" className="hidden md:block">Olá, Seja Bem vindo(a) {userName}!</Typography>
      <Profile/>
    </header>
  );
}

