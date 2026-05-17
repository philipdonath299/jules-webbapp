import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, Habit, Task, UserSettings, AppNotification } from '@/types';
import { startOfDay, format } from 'date-fns';

interface MomentumState extends AppState {
  // Actions
  setHabits: (habits: Habit[]) => void;
  addHabit: (habit: Habit) => void;
  toggleHabit: (habitId: string, date: Date) => void;
  deleteHabit: (habitId: string) => void;

  setTasks: (tasks: Task[]) => void;
  addTask: (task: Task) => void;
  toggleTask: (taskId: string) => void;
  deleteTask: (taskId: string) => void;

  updateUser: (user: Partial<UserSettings>) => void;
  setOnboarded: (value: boolean) => void;
  resetAll: () => void;
  setNotification: (notification: AppNotification | null) => void;
}

export const useMomentumStore = create<MomentumState>()(
  persist(
    (set) => ({
      habits: [],
      tasks: [],
      user: {
        name: 'Guest',
        isPremium: false,
        theme: 'system',
        notificationsEnabled: true,
      },
      onboarded: false,
      notification: null,

      setHabits: (habits) => set({ habits }),
      addHabit: (habit) => set((state) => ({ habits: [...state.habits, habit] })),
      toggleHabit: (habitId, date) => set((state) => {
        const dateStr = format(startOfDay(date), 'yyyy-MM-dd');
        return {
          habits: state.habits.map((h) => {
            if (h.id === habitId) {
              const isCompleted = h.completedDates.includes(dateStr);
              const newCompletedDates = isCompleted
                ? h.completedDates.filter((d) => d !== dateStr)
                : [...h.completedDates, dateStr];

              // Simple streak calculation logic (can be more complex)
              const streak = calculateStreak(newCompletedDates);

              return { ...h, completedDates: newCompletedDates, streak };
            }
            return h;
          }),
        };
      }),
      deleteHabit: (habitId) => set((state) => ({
        habits: state.habits.filter((h) => h.id !== habitId),
      })),

      setTasks: (tasks) => set({ tasks }),
      addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
      toggleTask: (taskId) => set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t
        ),
      })),
      deleteTask: (taskId) => set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== taskId),
      })),

      updateUser: (userUpdates) => set((state) => ({
        user: { ...state.user, ...userUpdates },
      })),
      setOnboarded: (value) => set({ onboarded: value }),
      resetAll: () => {
        set({ habits: [], tasks: [], onboarded: false });
        localStorage.removeItem('momentum-storage');
      },
      setNotification: (notification) => set({ notification }),
    }),
    {
      name: 'momentum-storage',
    }
  )
);

function calculateStreak(dates: string[]): number {
  if (dates.length === 0) return 0;

  const sortedDates = [...dates].sort((a, b) => b.localeCompare(a));
  let streak = 0;
  let currentDate = startOfDay(new Date());

  // Check if today is completed
  const todayStr = format(currentDate, 'yyyy-MM-dd');
  const hasCompletedToday = sortedDates.includes(todayStr);

  if (!hasCompletedToday) {
    // If not today, check if yesterday was completed to keep the streak alive
    const yesterday = new Date(currentDate);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = format(yesterday, 'yyyy-MM-dd');
    if (!sortedDates.includes(yesterdayStr)) {
        return 0;
    }
    // If yesterday was completed, we start checking from yesterday
    currentDate = yesterday;
  }

  // Iterate backwards and count consecutive days
  const checkDate = new Date(currentDate);
  while (true) {
    const checkDateStr = format(checkDate, 'yyyy-MM-dd');
    if (sortedDates.includes(checkDateStr)) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}
