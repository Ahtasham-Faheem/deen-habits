import AsyncStorage from '@react-native-async-storage/async-storage';
import { DayData, StreakData, UserSettings } from '../types';

const KEYS = {
  DEEDS_DATA: '@deeds_data',
  STREAK_DATA: '@streak_data',
  USER_SETTINGS: '@user_settings',
};

// Get today's date in YYYY-MM-DD format
export const getTodayDate = (): string => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

// Deeds Data
export const saveDayData = async (dayData: DayData): Promise<void> => {
  try {
    const allData = await getAllDaysData();
    allData[dayData.date] = dayData;
    await AsyncStorage.setItem(KEYS.DEEDS_DATA, JSON.stringify(allData));
  } catch (error) {
    console.error('Error saving day data:', error);
  }
};

export const getDayData = async (date: string): Promise<DayData | null> => {
  try {
    const allData = await getAllDaysData();
    return allData[date] || null;
  } catch (error) {
    console.error('Error getting day data:', error);
    return null;
  }
};

export const getAllDaysData = async (): Promise<Record<string, DayData>> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.DEEDS_DATA);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Error getting all days data:', error);
    return {};
  }
};

// Streak Data
export const saveStreakData = async (streakData: StreakData): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.STREAK_DATA, JSON.stringify(streakData));
  } catch (error) {
    console.error('Error saving streak data:', error);
  }
};

export const getStreakData = async (): Promise<StreakData> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.STREAK_DATA);
    return data ? JSON.parse(data) : { currentStreak: 0, bestStreak: 0, lastCompletedDate: null };
  } catch (error) {
    console.error('Error getting streak data:', error);
    return { currentStreak: 0, bestStreak: 0, lastCompletedDate: null };
  }
};

// User Settings
export const saveUserSettings = async (settings: UserSettings): Promise<void> => {
  try {
    await AsyncStorage.setItem(KEYS.USER_SETTINGS, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving user settings:', error);
  }
};

export const getUserSettings = async (): Promise<UserSettings> => {
  try {
    const data = await AsyncStorage.getItem(KEYS.USER_SETTINGS);
    return data ? JSON.parse(data) : {
      notificationsEnabled: false,
      theme: 'auto',
      reminderTime: '09:00',
    };
  } catch (error) {
    console.error('Error getting user settings:', error);
    return {
      notificationsEnabled: false,
      theme: 'auto',
      reminderTime: '09:00',
    };
  }
};

// Reset all data
export const resetAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([KEYS.DEEDS_DATA, KEYS.STREAK_DATA]);
  } catch (error) {
    console.error('Error resetting data:', error);
  }
};
