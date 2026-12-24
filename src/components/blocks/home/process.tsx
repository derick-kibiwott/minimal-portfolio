import { Code, Gauge, PenTool, Rocket } from "lucide-react";

import { GridRow } from "@/components/grid-row";

const steps = [
  { name: "Design", note: "Sketch the layout and keep only what matters.", icon: PenTool },
  { name: "Build", note: "Small, typed components with Next.js.", icon: Code },
  { name: "Polish", note: "Check speed, accessibility and details.", icon: Gauge },
  { name: "Ship", note: "Deploy, then improve from real feedback.", icon: Rocket },
];

export function Process() {
  return (
    <section aria-labelledby="process-heading">
      <div className="border-b border-border">
        <GridRow >
          <h2
            id="process-heading"
            className="px-4 py-2 text-4xl font-medium tracking-tight sm:px-6"
          >
            How I work
          </h2>
        </GridRow>
      </div>

      <div className="border-b border-border">
        <GridRow >
          <div className="relative px-4 py-8 sm:px-0">
            {/* track: vertical on mobile, horizontal from sm up.
                It runs from the first icon's center to the last one's. */}
            <div
              aria-hidden
              className="absolute top-13 bottom-23 left-9 w-px bg-border sm:top-13 sm:right-[12.5%] sm:bottom-auto sm:left-[12.5%] sm:h-px sm:w-auto"
            >
              <span className="absolute -left-px h-12 w-0.75 -translate-y-1/2 bg-linear-to-b from-transparent via-primary to-transparent motion-safe:animate-flow-y motion-reduce:hidden sm:hidden" />
              <span className="absolute -top-px hidden h-0.75 w-20 -translate-x-1/2 bg-linear-to-r from-transparent via-primary to-transparent motion-safe:animate-flow-x motion-reduce:hidden sm:block" />
            </div>

            <ol className="grid sm:grid-cols-4">
              {steps.map(({ name, note, icon: Icon }, i) => (
                <li
                  key={name}
                  className="relative flex h-24 gap-4 sm:h-auto sm:flex-col sm:items-center sm:gap-3 sm:px-3 sm:text-center"
                >
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-md border border-border bg-background text-muted-foreground motion-safe:animate-light"
                    // each icon lights up as the beam reaches it
                    style={{ animationDelay: `${i * 1.9}s` }}
                  >
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-widest">
                      {name}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">
                      {note}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </GridRow>
      </div>
    </section>
  );
}
