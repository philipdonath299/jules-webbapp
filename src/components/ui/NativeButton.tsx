"use client";

import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface NativeButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export const NativeButton = ({
  children,
  className,
  variant = "primary",
  size = "md",
  ...props
}: NativeButtonProps) => {
  const variants = {
    primary: "bg-[#007AFF] text-white",
    secondary: "bg-[#E5E5EA] dark:bg-[#2C2C2E] text-[#007AFF] dark:text-[#0A84FF]",
    ghost: "bg-transparent text-[#007AFF] dark:text-[#0A84FF]",
    danger: "bg-[#FF3B30] text-white",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm font-medium",
    md: "px-4 py-3 text-[17px] font-semibold",
    lg: "px-6 py-4 text-lg font-bold w-full",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn(
        "rounded-[12px] flex items-center justify-center transition-colors active:opacity-70",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
};
