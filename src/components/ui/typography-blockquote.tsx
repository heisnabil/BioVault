import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface TypographyBlockquoteProps {
  children: ReactNode;
  className?: string;
  author?: string;
}

export function TypographyBlockquote({
  children,
  className,
  author,
}: TypographyBlockquoteProps) {
  return (
    <figure className={cn("max-w-2xl mx-auto", className)}>
      <blockquote className="relative border-l-2 border-blue-/50 pl-6 py-2 italic text-lg md:text-xl text-white/80 leading-relaxed">
        <span className="absolute -left-3 -top-2 text-4xl text-blue-/30 font-serif">
          &ldquo;
        </span>
        {children}
        <span className="text-4xl text-blue-/30 font-serif">&rdquo;</span>
      </blockquote>
      {author && (
        <figcaption className="mt-4 pl-6 text-sm text-white/50">
          — {author}
        </figcaption>
      )}
    </figure>
  );
}
