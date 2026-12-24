import {CleanerTube} from "@/data/project-logos/cleaner-tube"
import { JsAnimations } from "./project-logos/js-animations";
import { NovaKicks } from "./project-logos/nova-kicks";
import { DripLogo } from "./project-logos/drip-logo";

export const projects = [

  {
    title: "Nova Kicks",
    description: "Minimalistic shoe e-commerce website for selling shoes.",
    tags: ["Node.js", "Postgres", "Drizzle"],
    href: "https://novakicks-shoes.vercel.app/",
    icon: NovaKicks
  },
  {
    title: "Drip Burgers Retro",
    description: "A retro website for Drip Burgers Restaurant.",
    tags: ["shadcn/ui", "Nextjs 16"],
    href: "https://drip-burgers-retro.vercel.app/",
    icon: DripLogo
  }, {
    title: "CleanerTube",
    description: "A customizable YouTube extension for a calmer, more focused viewing experience.",
    tags: ["Tailwind Css", "WTX"],
    href: "https://chromewebstore.google.com/detail/cleaner-tube/eaagpnbfincjadbpiagefdmhkghijpmh",
    icon: CleanerTube
  },
  {
    title: "Javascript Animations",
    description: "A collection of javascript animation using the canvas element",
    tags: ["HTML5","Javascript", "CSS"],
    href: "https://javascript-animations-xi.vercel.app",
    icon: JsAnimations
  },
];
