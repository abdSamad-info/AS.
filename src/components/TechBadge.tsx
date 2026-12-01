import React from "react";

interface TechBadgeProps {
  key?: React.Key;
  tag: string;
  size?: "sm" | "md";
  className?: string;
}

export default function TechBadge({ tag, size = "sm", className = "" }: TechBadgeProps) {
  const sizeClasses = size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs";

  return (
    <span
      className={`inline-flex items-center font-mono font-medium rounded-sm border border-hairline bg-elevated text-secondary ${sizeClasses} ${className}`}
    >
      {tag}
    </span>
  );
}
