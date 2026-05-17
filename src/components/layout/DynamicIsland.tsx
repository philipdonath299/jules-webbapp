"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useMomentumStore } from "@/store/useMomentumStore";

export const DynamicIsland = () => {
  const notification = useMomentumStore(state => state.notification);
  const setNotification = useMomentumStore(state => state.setNotification);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    if (notification) {
      const showTimer = setTimeout(() => setIsExpanded(true), 10);
      const hideTimer = setTimeout(() => {
        setIsExpanded(false);
        setTimeout(() => setNotification(null), 500); // Clear after exit animation
      }, 3000);
      return () => {
        clearTimeout(showTimer);
        clearTimeout(hideTimer);
      };
    }
  }, [notification, setNotification]);

  return (
    <div className="fixed top-2 left-0 right-0 z-[100] flex justify-center pointer-events-none">
      <motion.div
        layout
        initial={{ width: 120, height: 36, borderRadius: 20 }}
        animate={{
          width: isExpanded ? 350 : 120,
          height: isExpanded ? 80 : 36,
          borderRadius: isExpanded ? 32 : 20,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="bg-black shadow-lg pointer-events-auto flex items-center justify-center overflow-hidden px-4"
      >
        <AnimatePresence mode="wait">
          {!isExpanded ? (
            <motion.div
              key="compact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center space-x-2"
            >
              <div className="w-2 h-2 rounded-full bg-ios-green animate-pulse" />
              <span className="text-white text-xs font-semibold uppercase tracking-widest">Momentum</span>
            </motion.div>
          ) : (
            <motion.div
              key="expanded"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex items-center w-full space-x-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-2xl">
                {notification?.icon || "✨"}
              </div>
              <div className="flex-1">
                <h4 className="text-white text-sm font-bold">{notification?.title || "Notification"}</h4>
                <p className="text-white/60 text-xs">{notification?.message || "Something happened!"}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
