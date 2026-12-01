import { cn } from "@/lib/utils";

type IntroParagraphsProps = {
  paragraphs: readonly string[];
  className?: string;
};

// The design rule for long introductions: the opening paragraph stays at body
// size and carries a restrained accent rule; the rest read as plain body copy.
export function IntroParagraphs({ paragraphs, className }: IntroParagraphsProps) {
  const [opening, ...rest] = paragraphs;

  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="border-l-4 border-primary pl-5 text-sm font-medium leading-7 text-foreground sm:text-base sm:leading-8">
        {opening}
      </p>
      {rest.length > 0 ? (
        <div className="mt-8 space-y-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : null}
    </div>
  );
}
