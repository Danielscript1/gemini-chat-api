import type { TypographyProps } from "./Typography.types";

export function Typography({
  children,
  type = "p",
  className = "",
}: TypographyProps) {
  const Component = type;

  return (
    <Component className={className}>
      {children}
    </Component>
  );
}
