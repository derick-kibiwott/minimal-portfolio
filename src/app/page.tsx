import { About } from "@/components/blocks/home/about";
import { Contact } from "@/components/blocks/home/contact";
import { Hero } from "@/components/blocks/home/hero";
import { Process } from "@/components/blocks/home/process";
import { Projects } from "@/components/blocks/home/projects";
import { Stack } from "@/components/blocks/home/stack";
import { Timeline } from "@/components/blocks/home/timeline";
import { GridRow } from "@/components/grid-row";
import { SectionSeparator } from "@/components/section-seperator";

export default function Home() {
  return (
    <div>
      <Hero />
      <SectionSeparator />
      <About />
      <SectionSeparator />
      <Projects />
    <SectionSeparator />
      <Stack />
      <SectionSeparator />
      <Process />
      <SectionSeparator />
      <Timeline />
      <SectionSeparator />
      <Contact />
    </div>
  );
}
