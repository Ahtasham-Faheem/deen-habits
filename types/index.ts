export interface DeedCompletion {
  deedId: string;
  completed: boolean;
  timestamp: number;
}

export interface DayData {
  date: string; // YYYY-MM-DD format
  deeds: DeedCompletion[];
  progress: number;
}

export interface StreakData {
  currentStreak: number;
  bestStreak: number;
  lastCompletedDate: string | null;
}

export interface UserSettings {
  notificationsEnabled: boolean;
  theme: 'light' | 'dark' | 'auto';
  reminderTime: string; // HH:MM format
}

export interface Statistics {
  totalDeeds: number;
  weeklyProgress: number[];
  monthlyProgress: number[];
}
