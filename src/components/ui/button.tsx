import { cn } from "@/lib/utils";
import type * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "icon" | "default";
};

export function Button({
  className,
  variant = "default",
  size = "default",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 font-mono font-bold disabled:opacity-50",
        size === "sm" && "h-8 px-3 text-xs",
        size === "icon" && "h-8 w-8",
        size === "default" && "h-9 px-4 text-sm",
        variant === "default" && "bg-[#fbcc9b] text-[#003399]",
        variant === "outline" && "border border-[#003399] bg-white text-[#003399]",
        variant === "ghost" && "bg-transparent text-[#003399]",
        className
      )}
      {...props}
    />
  );
}
