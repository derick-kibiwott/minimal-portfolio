import { Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa6";

export const site = {
  name: "Derick Kibiwott",
  title: "Derick Kibiwott | Frontend Developer",
  description:
    "Frontend developer building clean, fast and accessible websites with Next.js and Tailwind CSS.",
  url: "https://kibiwott.com", // change this to your real domain
};

export const socials = [
  { href: "https://github.com/derick-kibiwott", label: "GitHub", icon: FaGithub },
  { href: "https://www.linkedin.com/in/derick-kibiwott/", label: "LinkedIn", icon: FaLinkedinIn },
  { href: "mailto:kibiwottderick@gmail.com", label: "Email", icon: Mail, internal: true },
];
