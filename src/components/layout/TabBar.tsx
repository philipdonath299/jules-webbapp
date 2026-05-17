"use client";

import { motion } from "framer-motion";
import { Home, Calendar, BarChart2, Settings, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface TabBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const TabBar = ({ activeTab, setActiveTab }: TabBarProps) => {
  const tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "habits", label: "Habits", icon: Calendar },
    { id: "planner", label: "Planner", icon: Plus },
    { id: "stats", label: "Stats", icon: BarChart2 },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-black/5 dark:border-white/5 safe-bottom">
      <div className="flex justify-around items-center h-[60px] max-w-md mx-auto px-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative flex flex-col items-center justify-center space-y-1 w-full"
            >
              <motion.div
                initial={false}
                animate={{
                  scale: isActive ? 1.2 : 1,
                  color: isActive ? "#007AFF" : "#8E8E93",
                }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              </motion.div>
              <span
                className={cn(
                  "text-[10px] font-medium transition-colors",
                  isActive ? "text-[#007AFF]" : "text-[#8E8E93]"
                )}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
