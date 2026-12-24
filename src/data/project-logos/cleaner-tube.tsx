
import type { SVGProps } from "react";

export interface SparkleIconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
}

export function CleanerTube({
  size = 24,
  color = "currentColor",
  className,
  ...props
}: SparkleIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      {...props}
    >
      <rect
        width="120"
        height="120"
        rx="4"
        fill="#FF2B2B"
      />
      <path
        d="M60 30L65.9397 54.0603L90 60L65.9397 65.9397L60 90L54.0603 65.9397L30 60L54.0603 54.0603L60 30Z"
        fill="#F5FBFF"
      />
    </svg>
  );
}
