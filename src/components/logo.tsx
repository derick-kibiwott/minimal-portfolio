
import type { SVGProps } from "react";

export interface LogoProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  absoluteStrokeWidth?: boolean;
}

export function Logo({
  size = 24,
  color = "currentColor",
  className,
  ...props
}: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      {...props}
    >
      <rect
        width="24"
        height="24"
        rx="12"
        fill="#00598A"
      />

      <path
        d="M5 5H13.4C17 5 19 7.90769 19 12C19 16.0923 17 19 13.4 19H5V5ZM8.36 8.76923H13.4C15.24 8.76923 15.96 9.95385 15.96 12C15.96 14.0462 15.24 15.2308 13.4 15.2308H8.36V8.76923Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill="white"
      />
    </svg>
  );
}
