import { Button } from "@/components/ui/button";
import { GridRow } from "@/components/grid-row";
import { FaWhatsapp } from "react-icons/fa6";

export function Contact() {
  return (
    <section aria-labelledby="contact-heading">
      <div className="border-b border-border">
        <GridRow >
          <h2
            id="contact-heading"
            className="px-4 py-2 text-4xl font-medium tracking-tight sm:px-6"
          >
            Get in touch
          </h2>
        </GridRow>
      </div>

      <div className="border-b border-border">
        <GridRow >
          <div className="flex flex-col items-start gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="max-w-sm leading-7 text-muted-foreground">
              Have a project in mind or just want to say hello? My inbox is open.
            </p>
            <Button size="lg" nativeButton={false} render={<a rel="noreferrer noopener" target="_blank" href="https://wa.me/254705676454" />}>
              <FaWhatsapp className="size-5" />
              Whatsapp Me
            </Button>
          </div>
        </GridRow>
      </div>
    </section>
  );
}
