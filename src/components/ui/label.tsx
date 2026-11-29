import { cn } from "@/lib/utils";
import type * as React from "react";

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("font-mono text-sm font-bold text-[#003399]", className)} {...props} />;
}
