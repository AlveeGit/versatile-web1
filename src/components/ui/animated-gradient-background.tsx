import React from "react";
import { cn } from "@/lib/utils";

interface AnimatedGradientBackgroundProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "subtle";
}

const AnimatedGradientBackground = ({
  children,
  className,
  variant = "default",
  ...props
}: AnimatedGradientBackgroundProps) => {
  const gradientClasses = {
    default:
      "bg-gradient-to-br from-blue-50 via-indigo-50 to-white animate-gradient bg-[length:400%_400%]",
    subtle:
      "bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 animate-gradient bg-[length:200%_200%]",
  };

  return (
    <div
      className={cn(
        gradientClasses[variant],
        "min-h-screen w-full overflow-hidden",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export { AnimatedGradientBackground };
