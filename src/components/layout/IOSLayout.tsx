"use client";

import { ReactNode } from "react";
import { TabBar } from "./TabBar";
import { DynamicIsland } from "./DynamicIsland";
import { motion, AnimatePresence } from "framer-motion";

interface IOSLayoutProps {
  children: ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const IOSLayout = ({ children, activeTab, setActiveTab }: IOSLayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen bg-[#F2F2F7] dark:bg-black text-black dark:text-white">
      <DynamicIsland />

      <main className="flex-1 pb-[80px] safe-top overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <TabBar activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};
