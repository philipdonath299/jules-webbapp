"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface NativeToggleProps {
  isOn: boolean;
  onToggle: (isOn: boolean) => void;
  className?: string;
}

export const NativeToggle = ({ isOn, onToggle, className }: NativeToggleProps) => {
  return (
    <motion.div
      onClick={() => onToggle(!isOn)}
      className={cn(
        "w-[51px] h-[31px] rounded-full p-0.5 cursor-pointer flex items-center transition-colors duration-300",
        isOn ? "bg-[#34C759]" : "bg-[#E5E5EA] dark:bg-[#39393D]",
        className
      )}
    >
      <motion.div
        layout
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
        }}
        className="w-[27px] h-[27px] bg-white rounded-full shadow-md"
        style={{ x: isOn ? 20 : 0 }}
      />
    </motion.div>
  );
};
