"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  className?: string;
}

export const BottomSheet = ({
  isOpen,
  onClose,
  children,
  title,
  className,
}: BottomSheetProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            drag="y"
            dragConstraints={{ top: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.y > 100) onClose();
            }}
            className={cn(
              "fixed bottom-0 left-0 right-0 z-[70] bg-[#F2F2F7] dark:bg-[#1C1C1E] rounded-t-[20px] max-h-[90vh] overflow-hidden shadow-2xl",
              className
            )}
          >
            <div className="w-12 h-1.5 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto my-3" />

            {title && (
              <div className="px-6 py-2 border-b border-gray-200 dark:border-gray-800">
                <h3 className="text-xl font-bold">{title}</h3>
              </div>
            )}

            <div className="overflow-y-auto max-h-[calc(90vh-60px)] px-6 pb-12 pt-2">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
