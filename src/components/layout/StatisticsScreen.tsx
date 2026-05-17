"use client";

import { useMomentumStore } from "@/store/useMomentumStore";
import { AppleCard } from "@/components/ui/AppleCard";
import { NativeButton } from "@/components/ui/NativeButton";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { motion } from "framer-motion";
import { format, subDays } from "date-fns";
import { Trophy, TrendingUp, Zap, Star } from "lucide-react";
import { useState } from "react";

export const StatisticsScreen = () => {
  const { habits } = useMomentumStore();
  const [showPremium, setShowPremium] = useState(false);

  const last7Days = Array.from({ length: 7 }, (_, i) => subDays(new Date(), 6 - i));

  const totalCompletions = habits.reduce((acc, h) => acc + h.completedDates.length, 0);
  const bestStreak = Math.max(...habits.map(h => h.streak), 0);

  return (
    <div className="px-6 py-4 space-y-6 max-w-md mx-auto">
      <header className="flex justify-between items-end pt-8">
        <div>
          <h1 className="text-3xl font-bold">Statistics</h1>
          <p className="text-gray-500 font-medium">Your progress journey</p>
        </div>
        <button
          onClick={() => setShowPremium(true)}
          className="px-3 py-1 bg-ios-yellow rounded-full text-[10px] font-extrabold uppercase tracking-widest text-black shadow-sm flex items-center"
        >
          <Star size={10} className="mr-1 fill-black" /> PRO
        </button>
      </header>

      <section className="grid grid-cols-2 gap-4">
        <AppleCard variant="elevated" className="p-4 flex flex-col justify-between h-32">
          <div className="p-2 bg-ios-blue/10 w-fit rounded-lg text-ios-blue">
            <Trophy size={20} />
          </div>
          <div>
            <p className="text-2xl font-bold">{totalCompletions}</p>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-tight">Total Check-ins</p>
          </div>
        </AppleCard>
        <AppleCard variant="elevated" className="p-4 flex flex-col justify-between h-32">
          <div className="p-2 bg-ios-orange/10 w-fit rounded-lg text-ios-orange">
            <Zap size={20} />
          </div>
          <div>
            <p className="text-2xl font-bold">{bestStreak}</p>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-tight">Best Streak</p>
          </div>
        </AppleCard>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold px-1">Weekly Activity</h2>
        <AppleCard className="p-6">
          <div className="flex items-end justify-between h-32 space-x-2">
            {last7Days.map((day, i) => {
              const dayStr = format(day, 'yyyy-MM-dd');
              const dayCompletions = habits.filter(h => h.completedDates.includes(dayStr)).length;
              const height = habits.length > 0 ? (dayCompletions / habits.length) * 100 : 0;

              return (
                <div key={dayStr} className="flex flex-col items-center flex-1 space-y-2">
                  <div className="w-full bg-ios-gray-6 dark:bg-ios-gray-2/20 rounded-full h-24 relative overflow-hidden">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${Math.max(height, 5)}%` }}
                      transition={{ type: "spring", damping: 20, stiffness: 100, delay: i * 0.05 }}
                      className="absolute bottom-0 left-0 right-0 bg-ios-blue rounded-full"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-gray-400">{format(day, 'EEE')[0]}</span>
                </div>
              );
            })}
          </div>
        </AppleCard>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold px-1">Habit Breakdown</h2>
        <div className="space-y-3">
          {habits.map((habit) => (
            <AppleCard key={habit.id} className="p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="text-xl">{habit.icon}</div>
                <p className="font-bold">{habit.name}</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="text-right">
                   <p className="text-sm font-bold">{habit.completedDates.length} days</p>
                   <p className="text-[10px] text-gray-500 font-medium">LIFETIME</p>
                </div>
                <ProgressRing progress={0.7} size={30} strokeWidth={4} color={habit.color} />
              </div>
            </AppleCard>
          ))}
        </div>
      </section>

      <BottomSheet isOpen={showPremium} onClose={() => setShowPremium(false)} title="Go Momentum Pro">
        <div className="py-6 space-y-8">
           <div className="text-center space-y-2">
             <div className="text-6xl mb-4">💎</div>
             <h3 className="text-2xl font-bold">Unlock Your Full Potential</h3>
             <p className="text-gray-500">Advanced analytics, unlimited habits, and custom themes.</p>
           </div>

           <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 rounded-2xl bg-white dark:bg-gray-800">
                <div className="w-10 h-10 rounded-full bg-ios-blue/10 flex items-center justify-center text-ios-blue">
                  <TrendingUp size={20} />
                </div>
                <div className="flex-1">
                  <p className="font-bold">Deep Insights</p>
                  <p className="text-xs text-gray-500">Understand your behavior patterns better.</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-4 rounded-2xl bg-white dark:bg-gray-800">
                <div className="w-10 h-10 rounded-full bg-ios-purple/10 flex items-center justify-center text-ios-purple">
                  <Star size={20} />
                </div>
                <div className="flex-1">
                  <p className="font-bold">Unlimited Habits</p>
                  <p className="text-xs text-gray-500">Track as many habits as you want.</p>
                </div>
              </div>
           </div>

           <NativeButton onClick={() => setShowPremium(false)} size="lg">
              Start 7-Day Free Trial
           </NativeButton>
           <p className="text-center text-[10px] text-gray-400">Then $4.99/month. Cancel anytime.</p>
        </div>
      </BottomSheet>
    </div>
  );
};
