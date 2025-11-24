import { ReactNode } from "react";

interface FigureProps {
  caption: string;
  children: ReactNode;
}

export function Figure({ caption, children }: FigureProps) {
  return (
    <figure>
      {children}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
