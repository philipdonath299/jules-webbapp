"use client";

import { useMomentumStore } from "@/store/useMomentumStore";
import { AppleCard } from "@/components/ui/AppleCard";
import { NativeButton } from "@/components/ui/NativeButton";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { format, startOfDay } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Zap, Check, Trash2, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Habit } from "@/types";

export const HabitScreen = () => {
  const { habits, toggleHabit, addHabit, deleteHabit, setNotification } = useMomentumStore();
  const [isAdding, setIsAdding] = useState(false);
  const [newHabitName, setNewHabitName] = useState("");

  const today = new Date();
  const todayStr = format(startOfDay(today), 'yyyy-MM-dd');

  const handleAddHabit = () => {
    if (!newHabitName.trim()) return;

    const colors = ["#007AFF", "#34C759", "#FF9500", "#FF2D55", "#AF52DE"];
    const icons = ["💧", "📖", "🏃", "🧘", "🍎", "🎸"];

    const habit: Habit = {
      id: Math.random().toString(36).substr(2, 9),
      name: newHabitName,
      icon: icons[Math.floor(Math.random() * icons.length)],
      color: colors[Math.floor(Math.random() * colors.length)],
      frequency: 'daily',
      completedDates: [],
      streak: 0,
      createdAt: new Date().toISOString(),
    };

    addHabit(habit);
    setNewHabitName("");
    setIsAdding(false);

    // Fake haptic
    if (typeof window !== "undefined" && window.navigator.vibrate) {
      window.navigator.vibrate(10);
    }
  };

  return (
    <div className="px-6 py-4 space-y-6 max-w-md mx-auto">
      <header className="flex justify-between items-end pt-8">
        <div>
          <h1 className="text-3xl font-bold">Habits</h1>
          <p className="text-gray-500 font-medium">Build consistency</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="w-10 h-10 rounded-full bg-ios-blue text-white flex items-center justify-center shadow-lg active:scale-90 transition-transform"
        >
          <Plus size={24} />
        </button>
      </header>

      <div className="space-y-4">
        {habits.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-40">
             <div className="text-6xl mb-4">🌱</div>
             <p className="font-medium text-lg">No habits tracked yet</p>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {habits.map((habit) => {
              const isCompleted = habit.completedDates.includes(todayStr);
              return (
                <motion.div
                  key={habit.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative overflow-hidden rounded-[20px]"
                >
                  {/* Background Swipe Actions */}
                  <div className="absolute inset-0 bg-ios-green flex items-center px-6 justify-start text-white">
                    <Check size={24} />
                  </div>
                  <div className="absolute inset-0 bg-ios-red flex items-center px-6 justify-end text-white">
                    <Trash2 size={24} />
                  </div>

                  <motion.div
                    drag="x"
                    dragConstraints={{ left: -100, right: 100 }}
                    dragElastic={0.1}
                    onDragEnd={(_, info) => {
                      if (info.offset.x > 70 && !isCompleted) {
                        toggleHabit(habit.id, today);
                        setNotification({
                          title: "Habit Completed!",
                          message: `Great job on your "${habit.name}" habit!`,
                          icon: habit.icon
                        });
                        if (navigator.vibrate) navigator.vibrate([10, 30, 10]);
                      } else if (info.offset.x < -70) {
                        deleteHabit(habit.id);
                        if (navigator.vibrate) navigator.vibrate(50);
                      }
                    }}
                    className="relative z-10"
                  >
                    <AppleCard className="p-4 flex items-center justify-between group" variant="flat">
                      <div className="flex items-center space-x-4">
                        <motion.button
                          whileTap={{ scale: 0.8 }}
                          onClick={() => {
                            const newStatus = !isCompleted;
                            toggleHabit(habit.id, today);
                            if (newStatus) {
                              setNotification({
                                title: "Habit Completed!",
                                message: `Great job on your "${habit.name}"!`,
                                icon: habit.icon
                              });
                            }
                          }}
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-all ${
                            isCompleted
                              ? "shadow-inner scale-95"
                              : "shadow-sm"
                          }`}
                          style={{
                            backgroundColor: isCompleted ? habit.color : "rgba(0,0,0,0.05)",
                            color: isCompleted ? "white" : "inherit"
                          }}
                        >
                          {isCompleted ? <Check size={24} strokeWidth={3} /> : habit.icon}
                        </motion.button>
                        <div>
                          <h4 className={`font-bold transition-all ${isCompleted ? "text-gray-400 line-through" : ""}`}>
                            {habit.name}
                          </h4>
                          <div className="flex items-center text-xs text-ios-orange font-bold">
                            <Zap size={12} className="mr-1 fill-ios-orange" />
                            {habit.streak} DAY STREAK
                          </div>
                        </div>
                      </div>
                      <ChevronRight size={18} className="text-gray-300" />
                    </AppleCard>
                  </motion.div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>

      <BottomSheet
        isOpen={isAdding}
        onClose={() => setIsAdding(false)}
        title="New Habit"
      >
        <div className="space-y-6 pt-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider px-1">Habit Name</label>
            <input
              autoFocus
              type="text"
              value={newHabitName}
              onChange={(e) => setNewHabitName(e.target.value)}
              placeholder="e.g. Drink Water"
              className="w-full p-4 rounded-2xl bg-white dark:bg-gray-800 border-none focus:ring-2 focus:ring-ios-blue text-lg"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <NativeButton onClick={() => setIsAdding(false)} variant="secondary">Cancel</NativeButton>
            <NativeButton onClick={handleAddHabit} variant="primary">Create</NativeButton>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
};
