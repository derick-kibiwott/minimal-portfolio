"use client";

import type { PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";

import { GridRow } from "@/components/grid-row";
import { projects } from "@/data/projects";
import { Button } from "@/components/ui/button";

// writes the cursor position to CSS variables, so React never re-renders
function track(event: PointerEvent<HTMLDivElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
}

const layer =
  "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/grid:opacity-100";

export function Projects() {
  return (
    <section aria-labelledby="projects-heading" id="projects">
      <div className="border-b border-border">
        <GridRow >
          <h2
            id="projects-heading"
            className="px-4 py-2 text-4xl font-medium tracking-tight sm:px-6"
          >
            Cool Stuff I&apos;ve done
          </h2>
        </GridRow>
      </div>

      <div className="border-b border-border">
        <GridRow >
          <div onPointerMove={track} className="group/grid relative bg-border">
            {/* behind the cards: only shows through the 1px lines */}
            <div
              aria-hidden
              className={`${layer} bg-[radial-gradient(220px_circle_at_var(--x)_var(--y),var(--primary),transparent)]`}
            />

            <ul className="relative grid gap-px sm:grid-cols-2">
              {projects.map(({ title, description, tags, icon: Icon, href }) => (
                <li key={title} className="bg-background/95 backdrop-blur-sm sm:last:odd:col-span-2">
                  <a
                    rel="noopener noreferrer"
                    target="_blank"
                    href={href}
                    className="group flex h-full flex-col gap-3 p-4 sm:p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <Icon />
                        <h3 className="font-medium">{title}</h3>
                      </div>
                      <Button variant="outline" className="group-hover:rotate-45 duration-700 transition-transform">
                      <ArrowUpRight className="size-4" />
                      </Button>
                    </div>
                    <p className="text-sm leading-6 text-muted-foreground">
                      {description}
                    </p>
                    <p className="mt-auto font-mono text-xs text-muted-foreground">
                      {tags.join(" · ")}
                    </p>
                  </a>
                </li>
              ))}
            </ul>

            {/* on top: a faint wash inside the cards */}
            <div
              aria-hidden
              className={`${layer} bg-[radial-gradient(300px_circle_at_var(--x)_var(--y),color-mix(in_oklab,var(--primary)_8%,transparent),transparent)]`}
            />
          </div>
        </GridRow>
      </div>
    </section>
  );
}
