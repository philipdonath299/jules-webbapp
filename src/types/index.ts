export type Habit = {
  id: string;
  name: string;
  icon: string;
  color: string;
  frequency: 'daily' | 'weekly';
  completedDates: string[]; // ISO date strings
  streak: number;
  createdAt: string;
};

export type Task = {
  id: string;
  title: string;
  isCompleted: boolean;
  dueDate: string;
  category: string;
};

export type UserSettings = {
  name: string;
  avatar?: string;
  isPremium: boolean;
  theme: 'light' | 'dark' | 'system';
  notificationsEnabled: boolean;
};

export type AppNotification = {
  title: string;
  message: string;
  icon?: string;
};

export type AppState = {
  habits: Habit[];
  tasks: Task[];
  user: UserSettings;
  onboarded: boolean;
  notification: AppNotification | null;
};
