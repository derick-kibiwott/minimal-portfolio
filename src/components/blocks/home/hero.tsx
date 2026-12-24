// components/blocks/hero.tsx
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { GridRow } from "@/components/grid-row";
import { SocialLinks } from "./social-links";
import { TextMorph } from "@/components/text-morph";
import Image from "next/image";

export function Hero() {
  return (
    <section>
      {/* breathing room above the headline */}
      <div className="border-b border-border">
        <GridRow >
          <div className="h-16 sm:h-24" />
        </GridRow>
      </div>

      <div className="border-b border-border">
        <GridRow >
            <p className="px-4 py-2 font-mono text-xs uppercase tracking-widest text-muted-foreground sm:px-6">
              Frontend developer
            </p>
        </GridRow>
      </div>

      <div className="border-b border-border">
        <GridRow >
          <h1 className="px-4 py-2 text-4xl font-medium tracking-tighter text-balance sm:px-6 sm:text-6xl">
            Hi, I’m Derick. I build simple, fast{" "}
            <span className="inline-grid">
              <span className="invisible col-start-1 row-start-1">
                experiences
              </span>
              <span className="col-start-1 row-start-1">
                <TextMorph />
              </span>
            </span>
          </h1>
        </GridRow>
      </div>

      <div className="border-b border-border">
        <GridRow >
          <p className="max-w-xl px-4 py-4 leading-7 text-muted-foreground sm:px-6">
            I design and develop clean interfaces with Next.js and Tailwind CSS,
            with a focus on detail, speed and accessibility.
          </p>
        </GridRow>
      </div>

      <div className="border-b border-border">
        <GridRow >
          <div className="flex flex-wrap gap-3 px-4 py-4 sm:px-6">
            <Button
              size={"lg"}
              nativeButton={false}
              render={<Link href="/work" />}
            >
              View my work
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size={"lg"}
              variant={"secondary"}
              nativeButton={false}
              render={<Link href="/about" />}
            >
              About me
            </Button>
          </div>
        </GridRow>
      </div>

      <div className="border-b border-border">
        <GridRow >
          <SocialLinks />
        </GridRow>
      </div>
    </section>
  );
}
