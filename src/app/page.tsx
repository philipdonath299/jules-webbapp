"use client";

import { useState, useEffect } from "react";
import { useMomentumStore } from "@/store/useMomentumStore";
import { IOSLayout } from "@/components/layout/IOSLayout";
import { Onboarding } from "@/components/layout/Onboarding";
import { Dashboard } from "@/components/layout/Dashboard";
import { HabitScreen } from "@/components/layout/HabitScreen";
import { StatisticsScreen } from "@/components/layout/StatisticsScreen";
import { SettingsScreen } from "@/components/layout/SettingsScreen";
import { PlannerScreen } from "@/components/layout/PlannerScreen";

export default function Home() {
  const { onboarded } = useMomentumStore();
  const [activeTab, setActiveTab] = useState("home");
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  if (!isMounted) {
    return <div className="min-h-screen bg-[#F2F2F7] dark:bg-black" />;
  }

  if (!onboarded) {
    return <Onboarding />;
  }

  return (
    <IOSLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === "home" && <Dashboard />}
      {activeTab === "habits" && <HabitScreen />}
      {activeTab === "stats" && <StatisticsScreen />}
      {activeTab === "settings" && <SettingsScreen />}
      {activeTab === "planner" && <PlannerScreen />}
    </IOSLayout>
  );
}
