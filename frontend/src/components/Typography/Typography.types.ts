import type { ReactNode } from "react";

export type TypographyProps = {
  children: ReactNode;
  type?: 
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "p"
    | "span";
  className?: string;
};