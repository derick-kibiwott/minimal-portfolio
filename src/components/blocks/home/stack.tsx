import { CodeXml } from "lucide-react";
import {
  SiGit,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

import { GridRow } from "@/components/grid-row";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// the drawing is 600 x 320 units; nodes and lines share these coordinates
const W = 600;
const H = 320;
const rows = [40, 120, 200, 280];

// official brand colors; black logos follow the text color so they show in dark mode
const left = [
  { name: "Next.js", icon: SiNextdotjs, color: "var(--foreground)" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
];

const right = [
  { name: "shadcn/ui", icon: SiShadcnui, color: "var(--foreground)" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Git", icon: SiGit, color: "#F05032" },
];

const nodes = [
  ...left.map((tool, i) => ({ ...tool, x: 60, y: rows[i] })),
  ...right.map((tool, i) => ({ ...tool, x: W - 60, y: rows[i] })),
];

// every path starts at its tool, so the beams travel inwards
function path(x: number, y: number) {
  const bend = x < W / 2 ? 180 : W - 180;
  return `M ${x} ${y} C ${bend} ${y}, ${bend} ${H / 2}, ${W / 2} ${H / 2}`;
}

const position = (x: number, y: number) => ({
  left: `${(x / W) * 100}%`,
  top: `${(y / H) * 100}%`,
});

// centers an element on its point in the drawing
const centered = "absolute -translate-x-1/2 -translate-y-1/2";
const boxClass =
  "flex items-center justify-center rounded-md border border-border bg-background";

export function Stack() {
  return (
    <section aria-labelledby="stack-heading">
      <div className="border-b border-border">
        <GridRow >
          <h2
            id="stack-heading"
            className="px-4 py-2 text-4xl font-medium tracking-tight sm:px-6"
          >
            Tools I use
          </h2>
        </GridRow>
      </div>

      <div className="border-b border-border">
        <GridRow >
          <div className="relative aspect-600/320 w-full">
            <svg
              aria-hidden
              viewBox={`0 0 ${W} ${H}`}
              fill="none"
              className="absolute inset-0 size-full"
            >
              {nodes.map(({ name, x, y, color }, i) => (
                <g key={name} style={{ color }}>
                  <path d={path(x, y)} className="stroke-border" />
                  <path
                    d={path(x, y)}
                    pathLength={100}
                    strokeWidth={1.5}
                    strokeLinecap="round"
                    strokeDasharray="12 112"
                    stroke="currentColor"
                    className="animate-beam motion-reduce:hidden"
                    // uneven delays so the beams don't move in lockstep
                    style={{ animationDelay: `-${(i * 1.1) % 3}s` }}
                  />
                </g>
              ))}
            </svg>

            <ul>
              {nodes.map(({ name, icon: Icon, color, x, y }) => (
                // the li is positioned, so the trigger inside it has a real box
                <li key={name} style={position(x, y)} className={centered}>
                  <Tooltip>
                    <TooltipTrigger
                      style={{ color }}
                      className={`${boxClass} size-9 sm:size-12`}
                    >
                      <Icon aria-hidden className="size-4 sm:size-5" />
                      <span className="sr-only">{name}</span>
                    </TooltipTrigger>
                    <TooltipContent>{name}</TooltipContent>
                  </Tooltip>
                </li>
              ))}
            </ul>

            <div
              aria-hidden
              style={position(W / 2, H / 2)}
              className={`${centered} ${boxClass} size-14 sm:size-20`}
            >
              <CodeXml className="size-6 sm:size-8" />
            </div>
          </div>
        </GridRow>
      </div>
    </section>
  );
}
