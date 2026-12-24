import { GridRow } from "@/components/grid-row";
import { experience } from "@/data/experience";

export function Timeline() {
  return (
    <section aria-labelledby="experience-heading">
      <div className="border-b border-border">
        <GridRow >
          <h2
            id="experience-heading"
            className="px-4 py-2 text-4xl font-medium tracking-tight sm:px-6"
          >
            Experience
          </h2>
        </GridRow>
      </div>

      <div className="border-b border-border">
        <GridRow >
          <ol className="px-4 pt-8 sm:px-6">
            {experience.map(({ period, role, place, summary }) => (
              <li
                key={period}
                className="timeline-item group relative pb-8 pl-8"
              >
                {/* track, with the fill on top */}
                <span
                  aria-hidden
                  className="absolute top-3 -bottom-3 left-1.25 w-px bg-border group-last:hidden"
                >
                  <span className="timeline-fill block size-full origin-top bg-primary" />
                </span>
                <span
                  aria-hidden
                  className="timeline-dot absolute top-1.5 left-0 size-2.75 rounded-full border border-primary bg-primary"
                />

                <p className="font-mono text-xs text-muted-foreground">
                  {period}
                </p>
                <h3 className="mt-1 font-medium">
                  {role}{" "}
                  <span className="font-normal text-muted-foreground">
                    · {place}
                  </span>
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {summary}
                </p>
              </li>
            ))}
          </ol>
        </GridRow>
      </div>
    </section>
  );
}
