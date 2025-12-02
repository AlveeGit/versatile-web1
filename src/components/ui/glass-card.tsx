import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "accent" | "light";
  padding?: "default" | "small" | "large" | "none";
  animation?: "fade-in" | "scale-in" | "slide-up" | "none";
  animationDelay?: number;
}

const GlassCard = ({
  children,
  className,
  variant = "default",
  padding = "default",
  animation = "none",
  animationDelay = 0,
  ...props
}: GlassCardProps) => {
  const variantClasses = {
    default: "bg-white/80 backdrop-blur-md border border-white/50 shadow-soft",
    accent:
      "bg-white/90 backdrop-blur-md border-l-4 border-primary border-white/50 shadow-soft",
    light: "bg-white/40 backdrop-blur-sm border border-white/30 shadow-soft",
  };

  const paddingClasses = {
    default: "p-6",
    small: "p-4",
    large: "p-8",
    none: "p-0",
  };

  const animationClasses = {
    "fade-in": "animate-fade-in",
    "scale-in": "animate-scale-in",
    "slide-up": "animate-slide-up",
    none: "",
  };

  const style = animationDelay
    ? { animationDelay: `${animationDelay}ms` }
    : undefined;

  return (
    <div
      className={cn(
        variantClasses[variant],
        paddingClasses[padding],
        animationClasses[animation],
        "rounded-xl",
        className
      )}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
};

export { GlassCard };
