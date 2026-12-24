import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

const socials = [
  { href: "https://github.com/derick-kibiwott", label: "GitHub", icon: FaGithub },
  { href: "https://www.linkedin.com/in/derick-kibiwott/", label: "LinkedIn", icon: FaLinkedinIn },
  { href: "mailto:kibiwottderick@gmail.com", label: "Email", icon: Mail, internal: true },
];

export function SocialLinks() {
  return (
    <ul className="grid grid-cols-3 divide-x divide-border text-sm">
      {socials.map(({ href, label, icon: Icon, internal }) => {

        return (
          <li key={label}>
            <a
              href={href}
              target={!internal ? "_blank" : undefined}
              rel={!internal ? "noopener noreferrer": undefined}
              className="group relative flex items-center justify-center py-3 text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:text-foreground"
            >
              {/* hatched fill, same pattern as the gutters */}
              <span
                aria-hidden
                className="absolute inset-0 bg-[repeating-linear-gradient(315deg,var(--border)_0,var(--border)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              <span className="relative flex items-center">
                <Icon
                  aria-hidden
                  className="mr-2 size-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:-rotate-6"
                />
                {label}
                {/* grows from zero width, so the label shifts over smoothly */}
                <ArrowUpRight
                  aria-hidden
                  className="h-3.5 w-0 -translate-x-1 opacity-0 transition-all duration-300 group-hover:ml-1 group-hover:w-3.5 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:ml-1 group-focus-visible:w-3.5 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
                />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
