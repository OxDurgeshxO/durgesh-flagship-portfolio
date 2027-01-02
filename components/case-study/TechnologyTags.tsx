import React from "react";

interface Props {
  technologies: { name: string; category: string }[];
}

export default function TechnologyTags({ technologies }: Props) {
  return (
    <ul aria-label="Technology stack" className="my-4 flex flex-wrap gap-2.5">
      {technologies.map((tech) => (
        <li
          key={tech.name}
          className="flex items-center gap-1.5 rounded-[10px] border border-border bg-muted px-3 py-1 font-mono text-xs text-ink transition-colors hover:border-primary/50"
        >
          <span aria-hidden className="size-1.5 rounded-full bg-primary" />
          <span className="font-semibold">{tech.name}</span>
          <span className="text-[10px] text-muted-foreground">({tech.category})</span>
        </li>
      ))}
    </ul>
  );
}
