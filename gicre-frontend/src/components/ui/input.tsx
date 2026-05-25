import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      placeholder=" "
      className={cn(
        // SIZE
        "h-14 w-full min-w-0",

        // BASE
        "rounded-xl border border-border/60 bg-background",

        // SPACING (floating safe)
        "px-3 pt-7 pb-2",

        // TEXT
        "text-sm text-foreground",

        // PLACEHOLDER
        "placeholder:text-transparent",

        // TRANSITION
        "transition-all duration-300 ease-out",

        // HOVER (GICRE PRIMARY subtle)
        "hover:border-[#1d429c]/40",

        // FOCUS (MAIN BRAND COLOR)
        "focus-visible:border-[#1d429c]",
        "focus-visible:ring-4 focus-visible:ring-[#1d429c]/15",
        "focus-visible:shadow-md",

        // ERROR (danger color)
        "aria-invalid:border-[#E12E34]/70",
        "aria-invalid:ring-4 aria-invalid:ring-[#E12E34]/15",

        // SUCCESS (optional future use)
        "data-[state=success]:border-[#169939]/60",
        "data-[state=success]:ring-4 data-[state=success]:ring-[#169939]/10",

        // DARK MODE CLEAN
        "dark:border-border/40 dark:bg-input/10",
        "dark:hover:border-[#1d429c]/40",

        className,
      )}
      {...props}
    />
  );
}

export { Input };
