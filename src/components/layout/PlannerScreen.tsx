"use client";

import { useMomentumStore } from "@/store/useMomentumStore";
import { AppleCard } from "@/components/ui/AppleCard";
import { NativeButton } from "@/components/ui/NativeButton";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { format, startOfDay } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, CheckCircle2, Circle, Trash2, Calendar } from "lucide-react";
import { useState } from "react";
import { Task } from "@/types";

export const PlannerScreen = () => {
  const { tasks, addTask, toggleTask, deleteTask, setNotification } = useMomentumStore();
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const today = new Date();
  const todayStr = format(startOfDay(today), 'yyyy-MM-dd');
  const todaysTasks = tasks.filter(t => t.dueDate === todayStr);

  const handleAddTask = () => {
    if (!newTaskTitle.trim()) return;

    const task: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTaskTitle,
      isCompleted: false,
      dueDate: todayStr,
      category: 'General',
    };

    addTask(task);
    setNewTaskTitle("");
    setIsAdding(false);
  };

  return (
    <div className="px-6 py-4 space-y-6 max-w-md mx-auto">
      <header className="flex justify-between items-end pt-8">
        <div>
          <h1 className="text-3xl font-bold">Daily Planner</h1>
          <p className="text-gray-500 font-medium">Focus on today</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="w-10 h-10 rounded-full bg-ios-blue text-white flex items-center justify-center shadow-lg active:scale-90 transition-transform"
        >
          <Plus size={24} />
        </button>
      </header>

      <div className="space-y-4">
        {todaysTasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center opacity-40">
             <div className="text-6xl mb-4">📝</div>
             <p className="font-medium text-lg">No tasks for today</p>
             <button onClick={() => setIsAdding(true)} className="text-ios-blue text-sm font-bold mt-2">Add your first task</button>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {todaysTasks.map((task) => (
                <motion.div
                  key={task.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative overflow-hidden rounded-[20px]"
                >
                  {/* Background Swipe Actions */}
                  <div className="absolute inset-0 bg-ios-green flex items-center px-6 justify-start text-white">
                    <CheckCircle2 size={24} />
                  </div>
                  <div className="absolute inset-0 bg-ios-red flex items-center px-6 justify-end text-white">
                    <Trash2 size={24} />
                  </div>

                  <motion.div
                    drag="x"
                    dragConstraints={{ left: -100, right: 100 }}
                    dragElastic={0.1}
                    onDragEnd={(_, info) => {
                      if (info.offset.x > 70 && !task.isCompleted) {
                        toggleTask(task.id);
                        setNotification({
                          title: "Task Completed!",
                          message: `Done: "${task.title}"`,
                          icon: "✅"
                        });
                        if (navigator.vibrate) navigator.vibrate([10, 30, 10]);
                      } else if (info.offset.x < -70) {
                        deleteTask(task.id);
                        if (navigator.vibrate) navigator.vibrate(50);
                      }
                    }}
                    className="relative z-10"
                  >
                    <AppleCard className="p-4 flex items-center justify-between group" variant="flat">
                      <div className="flex items-center space-x-4 flex-1">
                        <button
                          onClick={() => {
                            const newStatus = !task.isCompleted;
                            toggleTask(task.id);
                            if (newStatus) {
                              setNotification({
                                title: "Task Completed!",
                                message: `Done: "${task.title}"`,
                                icon: "✅"
                              });
                            }
                          }}
                          className={`transition-colors ${task.isCompleted ? "text-ios-green" : "text-gray-300 dark:text-gray-600"}`}
                        >
                          {task.isCompleted ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                        </button>
                        <span className={`font-medium transition-all ${task.isCompleted ? "text-gray-400 line-through" : ""}`}>
                          {task.title}
                        </span>
                      </div>
                    </AppleCard>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <BottomSheet isOpen={isAdding} onClose={() => setIsAdding(false)} title="Add Task">
        <div className="space-y-6 pt-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider px-1">What needs to be done?</label>
            <input
              autoFocus
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="e.g. Finish project proposal"
              className="w-full p-4 rounded-2xl bg-white dark:bg-gray-800 border-none focus:ring-2 focus:ring-ios-blue text-lg"
              onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
            />
          </div>

          <div className="flex items-center space-x-2 text-ios-blue p-2">
             <Calendar size={18} />
             <span className="text-sm font-bold">Today</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <NativeButton onClick={() => setIsAdding(false)} variant="secondary">Cancel</NativeButton>
            <NativeButton onClick={handleAddTask} variant="primary">Add Task</NativeButton>
          </div>
        </div>
      </BottomSheet>
    </div>
  );
};
