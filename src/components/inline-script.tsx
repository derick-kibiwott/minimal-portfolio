"use client";

export function InlineScript({ html }: { html: string }) {
  return (
    <script
      // runs from the server HTML; inert (and no warning) if React renders it
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
