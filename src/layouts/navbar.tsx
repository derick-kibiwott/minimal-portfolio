"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";

import { GridRow } from "@/components/grid-row";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SwitcherButton } from "@/components/ui/switcher-button";
import { Logo } from "@/components/logo";

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
];

function ContactButton({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <SwitcherButton
      size="lg"
      className={className}
      icon={
        <ArrowUpRight className="transition-transform group-hover/button:rotate-45" />
      }
      nativeButton={false}
      render={<Link rel="noreferrer noopener" target="_blank" href="https://wa.me/254705676454" onClick={onClick} />}
    >
      Contact me
    </SwitcherButton>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const linkClass = (href: string) =>
    pathname.includes(href)
      ? "text-foreground"
      : "text-muted-foreground transition-colors hover:text-foreground";

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <GridRow>
        <nav className="flex h-14 items-center justify-between gap-3 px-4 sm:px-[clamp(2.5rem,4vw,3rem)]">
          <Link
            href="/"
            className="truncate font-mono text-sm font-medium tracking-tight flex gap-1 items-center"
          >
            <Logo className="size-8"/>
            Derick Kibiwott
          </Link>

          <ul className="hidden items-center gap-6 text-sm md:flex">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Button variant={"ghost"} className={linkClass(href)} nativeButton={false} render={ <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                />}>
                  {label}
                  </Button>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />

            {/* wrappers control visibility, so button styles can't override it */}
            <div className="hidden md:block">
              <ContactButton />
            </div>

            <div className="md:hidden">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger
                  render={<Button size="icon-lg" variant="outline" />}
                  aria-label="Open menu"
                >
                  <Menu />
                </SheetTrigger>

                <SheetContent side="right" className="gap-0">
                  <SheetHeader className="border-b border-border">
                    <SheetTitle className="font-mono text-sm">Menu</SheetTitle>
                    <SheetDescription className="sr-only">
                      Site navigation
                    </SheetDescription>
                  </SheetHeader>

                  <ul className="divide-y divide-border border-b border-border text-sm">
                    {[{ href: "/", label: "Home" }, ...links].map(
                      ({ href, label }) => (
                        <li key={href}>
                          <Button
                            nativeButton={false}
                            variant={"ghost"}
                            className={`w-full justify-start rounded-none ${
                              pathname === href
                                ? "text-foreground"
                                : "text-muted-foreground"
                            }`}
                            aria-current={
                              pathname === href ? "page" : undefined
                            }
                            render={<Link href={href} onClick={close} />}
                          >
                            {label}
                          </Button>
                        </li>
                      ),
                    )}
                  </ul>

                  <div className="mt-auto p-4">
                    <ContactButton className="w-full" onClick={close} />
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </nav>
      </GridRow>
    </header>
  );
}
