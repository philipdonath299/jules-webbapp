"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { NativeButton } from "@/components/ui/NativeButton";
import { useMomentumStore } from "@/store/useMomentumStore";

const steps = [
  {
    title: "Welcome to Momentum",
    description: "Your daily companion for building lasting habits and staying productive.",
    image: "🎯",
  },
  {
    title: "Track Your Progress",
    description: "Visualize your journey with beautiful progress rings and streak counters.",
    image: "📈",
  },
  {
    title: "Stay Focused",
    description: "Organize your daily tasks and focus on what truly matters.",
    image: "⚡",
  },
];

export const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const setOnboarded = useMomentumStore((state) => state.setOnboarded);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setOnboarded(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] bg-white dark:bg-black flex flex-col px-8 py-12">
      <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="flex flex-col items-center space-y-6"
          >
            <div className="text-8xl mb-4">{steps[currentStep].image}</div>
            <h1 className="text-4xl font-bold tracking-tight">{steps[currentStep].title}</h1>
            <p className="text-xl text-gray-500 dark:text-gray-400 max-w-[280px]">
              {steps[currentStep].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="space-y-6">
        <div className="flex justify-center space-x-2">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === currentStep ? "w-6 bg-ios-blue" : "bg-gray-300 dark:bg-gray-700"
              }`}
            />
          ))}
        </div>
        <NativeButton onClick={nextStep} variant="primary" size="lg">
          {currentStep === steps.length - 1 ? "Get Started" : "Continue"}
        </NativeButton>
      </div>
    </div>
  );
};
