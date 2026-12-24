  import Link from "next/link";
  import { ArrowUp, ArrowUpRight } from "lucide-react";

  import { GridRow } from "@/components/grid-row";
  import { cacheLife } from "next/cache";
  import { socials } from "@/data/site";

  const columns = [
    {
      title: "Pages",
      links: [
        { label: "Home", href: "/" },
        { label: "Projects", href: "/projects" },
        { label: "About", href: "/about" },
      ],
    },
    {
      title: "Connect",
      links: socials,
    },
  ];

  const linkClass =
    "group inline-flex hover:-translate-x-2 duration-700 transition-all items-center gap-1 text-muted-foreground hover:text-foreground";

  export function Footer() {
    return (
      <footer className="border-t border-border">
        <div className="border-b border-border">
          <GridRow>
            <div className="grid gap-px bg-border sm:grid-cols-[2fr_1fr_1fr]">
              <div className="flex flex-col justify-between gap-6 bg-background p-4 sm:px-[clamp(2.5rem,4vw,3rem)]">
                <p className="max-w-60 text-lg font-medium tracking-tight text-balance">
                  Let’s build something simple and fast.
                </p>
                <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  {/* pulsing dot: delete this line if you aren't looking */}
                  <span aria-hidden className="relative flex size-2">
                    <span className="absolute size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                    <span className="relative size-2 rounded-full bg-emerald-500" />
                  </span>
                  Available for work
                </p>
              </div>

              {columns.map(({ title, links }) => (
                <nav key={title} aria-label={title} className="bg-background p-4 sm:p-6">
                  <p className="font-mono text-xs uppercase tracking-widest">
                    {title}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {links.map(({ label, href }) => (
                      <li key={label}>
                        {href.startsWith("/") ? (
                          <Link href={href} className={linkClass}>
                            {label}
                          </Link>
                        ) : (
                          <a
                            href={href}
                            className={linkClass}
                            {...(href.startsWith("http") && {
                              target: "_blank",
                              rel: "noopener noreferrer",
                            })}
                          >
                            {label}
                            <ArrowUpRight
                              aria-hidden
                              className="size-3.5 opacity-0 transition-all group-hover:opacity-100 group-focus-visible:opacity-100"
                            />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </GridRow>
        </div>

        {/* oversized wordmark, filled with the same hatching as the gutters */}
        <div className="border-b border-border">
          <GridRow>
            <div aria-hidden className="@container overflow-hidden text-center select-none">
              <p className="bg-[repeating-linear-gradient(315deg,var(--foreground)_0,var(--foreground)_1px,transparent_0,transparent_50%)] bg-size-[6px_6px] bg-clip-text pb-[3cqw] text-[31cqw] leading-none font-bold tracking-tighter text-transparent opacity-40 transition-opacity duration-500 hover:opacity-100">
                derick
              </p>
            </div>
          </GridRow>
        </div>
  <FooterDate />

      </footer>
    );
  }

  async function FooterDate() {
    "use cache"
    cacheLife("days")
    return (
      <GridRow>
        <div className="flex items-center justify-between px-4 py-4 font-mono text-xs text-muted-foreground sm:px-6">
          <p>© {new Date().getFullYear()} Derick Kibiwott</p>
          <a href="#" className={linkClass}>
            Back to top
            <ArrowUp aria-hidden className="size-3.5 transition-transform motion-safe:group-hover:-translate-y-0.5" />
          </a>
        </div>
      </GridRow>
    )
  }
