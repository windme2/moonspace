import React from "react";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      fill="none"
      className={className}
    >
      <circle cx="50" cy="50" r="50" fill="hsl(var(--primary))" />
      <path
        d="M 31 72 L 31 46 A 19 19 0 0 1 69 46 L 69 72"
        stroke="hsl(var(--background))"
        strokeWidth="15"
        strokeLinecap="round"
      />
    </svg>
  );
}
