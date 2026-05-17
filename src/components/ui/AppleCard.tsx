"use client";

import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface AppleCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  className?: string;
  variant?: "elevated" | "flat" | "glass";
}

export const AppleCard = ({
  children,
  className,
  variant = "elevated",
  ...props
}: AppleCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 0.99 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={cn(
        "rounded-[20px] overflow-hidden",
        variant === "elevated" && "bg-white dark:bg-[#1C1C1E] shadow-sm",
        variant === "flat" && "bg-white dark:bg-[#1C1C1E]",
        variant === "glass" && "glass border border-white/20 dark:border-white/10",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
