"use client";

import { useMomentumStore } from "@/store/useMomentumStore";
import { AppleCard } from "@/components/ui/AppleCard";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { format } from "date-fns";
import { Plus, ChevronRight, Zap, Target } from "lucide-react";

export const Dashboard = () => {
  const { habits, tasks, user } = useMomentumStore();

  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const completedHabitsToday = habits.filter(h => h.completedDates.includes(todayStr)).length;
  const habitProgress = habits.length > 0 ? completedHabitsToday / habits.length : 0;

  const tasksToday = tasks.filter(t => t.dueDate === todayStr);
  const completedTasks = tasksToday.filter(t => t.isCompleted).length;
  const taskProgress = tasksToday.length > 0 ? completedTasks / tasksToday.length : 0;

  return (
    <div className="px-6 py-4 space-y-8 max-w-md mx-auto">
      <header className="flex justify-between items-end pt-8">
        <div>
          <p className="text-gray-500 font-medium uppercase text-xs tracking-wider">
            {format(new Date(), "EEEE, MMM d")}
          </p>
          <h1 className="text-3xl font-bold">Howdy, {user.name}</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-ios-gray-5 dark:bg-ios-gray-2 overflow-hidden flex items-center justify-center">
          <span className="text-lg">👤</span>
        </div>
      </header>

      <section className="grid grid-cols-2 gap-4">
        <AppleCard variant="elevated" className="p-4 flex flex-col items-center justify-center space-y-3">
          <ProgressRing progress={habitProgress} size={80} color="#34C759" backgroundColor="rgba(52, 199, 89, 0.1)" />
          <div className="text-center">
            <p className="text-sm font-semibold">Habits</p>
            <p className="text-xs text-gray-500">{completedHabitsToday}/{habits.length} Done</p>
          </div>
        </AppleCard>

        <AppleCard variant="elevated" className="p-4 flex flex-col items-center justify-center space-y-3">
          <ProgressRing progress={taskProgress} size={80} color="#007AFF" backgroundColor="rgba(0, 122, 255, 0.1)" />
          <div className="text-center">
            <p className="text-sm font-semibold">Tasks</p>
            <p className="text-xs text-gray-500">{completedTasks}/{tasksToday.length} Done</p>
          </div>
        </AppleCard>
      </section>

      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-xl font-bold">Featured Habits</h2>
          <button className="text-ios-blue text-sm font-medium flex items-center">
            View All <ChevronRight size={16} />
          </button>
        </div>

        {habits.length === 0 ? (
          <AppleCard variant="glass" className="p-8 flex flex-col items-center text-center space-y-4">
            <div className="w-16 h-16 bg-ios-blue/10 rounded-2xl flex items-center justify-center text-ios-blue">
               <Plus size={32} />
            </div>
            <div>
              <h3 className="font-bold">No Habits Yet</h3>
              <p className="text-sm text-gray-500">Start your journey by adding your first habit.</p>
            </div>
          </AppleCard>
        ) : (
          <div className="space-y-3">
            {habits.slice(0, 3).map((habit) => (
              <AppleCard key={habit.id} className="p-4 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="text-2xl w-10 h-10 flex items-center justify-center bg-gray-50 dark:bg-gray-800 rounded-xl">
                    {habit.icon}
                  </div>
                  <div>
                    <h4 className="font-bold">{habit.name}</h4>
                    <div className="flex items-center text-xs text-ios-orange font-medium">
                      <Zap size={12} className="mr-1 fill-ios-orange" />
                      {habit.streak} day streak
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                   <ProgressRing
                    progress={habit.completedDates.includes(todayStr) ? 1 : 0}
                    size={32}
                    strokeWidth={4}
                    color={habit.color}
                  />
                </div>
              </AppleCard>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-xl font-bold">AI Insights</h2>
        </div>
        <AppleCard className="p-5 bg-gradient-to-br from-ios-indigo/10 to-ios-purple/10 border-none">
          <div className="flex items-start space-x-3">
             <div className="p-2 bg-white dark:bg-black/20 rounded-xl shadow-sm text-ios-purple">
               <Target size={20} />
             </div>
             <div className="space-y-1">
               <p className="text-sm font-semibold">Morning Momentum</p>
               <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                 You&apos;re 40% more likely to complete your tasks if you start with &quot;{habits[0]?.name || 'Reading'}&quot;. Keep it up!
               </p>
             </div>
          </div>
        </AppleCard>
      </section>
    </div>
  );
};
