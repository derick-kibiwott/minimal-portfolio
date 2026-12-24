import { GridRow } from "@/components/grid-row";

export function About() {
  return (
    <section aria-labelledby="about-heading" id="about">
    <div className="border-b border-border">
           <GridRow >
             <h1 className="px-4 py-2 text-4xl font-medium tracking-tighter sm:px-6" id="about-heading">
               About me
             </h1>
           </GridRow>
         </div>

         <div className="border-b border-border">
           <GridRow >
             <p className="max-w-xl px-4 py-4 leading-7 text-muted-foreground sm:px-6">
               I’m Derick, a frontend developer. I like building real-world websites and apps that convert
             </p>
           </GridRow>
         </div>
    </section>
  )
}
