import { StreakData, DayData } from '../types';
import { getTodayDate } from '../storage';

export const calculateStreak = (
  allDaysData: Record<string, DayData>,
  currentStreakData: StreakData
): StreakData => {
  const today = getTodayDate();
  const todayData = allDaysData[today];
  
  // If no deeds completed today, return current streak
  if (!todayData || todayData.progress === 0) {
    return currentStreakData;
  }

  const yesterday = getYesterdayDate();
  const lastCompleted = currentStreakData.lastCompletedDate;

  let newStreak = currentStreakData.currentStreak;

  // If this is the first completion or streak was broken
  if (!lastCompleted) {
    newStreak = 1;
  } else if (lastCompleted === yesterday) {
    // Continuing streak
    newStreak = currentStreakData.currentStreak + 1;
  } else if (lastCompleted === today) {
    // Already counted today
    return currentStreakData;
  } else {
    // Streak broken, start new
    newStreak = 1;
  }

  const newBestStreak = Math.max(newStreak, currentStreakData.bestStreak);

  return {
    currentStreak: newStreak,
    bestStreak: newBestStreak,
    lastCompletedDate: today,
  };
};

const getYesterdayDate = (): string => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday.toISOString().split('T')[0];
};

export const checkStreakContinuity = (
  allDaysData: Record<string, DayData>
): number => {
  const dates = Object.keys(allDaysData).sort().reverse();
  let streak = 0;
  const today = getTodayDate();
  
  for (let i = 0; i < dates.length; i++) {
    const date = dates[i];
    const dayData = allDaysData[date];
    
    if (dayData.progress > 0) {
      const expectedDate = getDateDaysAgo(streak);
      if (date === expectedDate) {
        streak++;
      } else {
        break;
      }
    }
  }
  
  return streak;
};

const getDateDaysAgo = (daysAgo: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};
