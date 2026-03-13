import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import * as Haptics from 'expo-haptics';
import { Colors } from '../../constants/Colors';
import { DAILY_DEEDS, MOTIVATIONAL_MESSAGES } from '../../constants/Deeds';
import { DeedItem } from '../../components/DeedItem';
import { ProgressCircle } from '../../components/ProgressCircle';
import { StatCard } from '../../components/StatCard';
import { 
  getTodayDate, 
  getDayData, 
  saveDayData, 
  getStreakData, 
  saveStreakData 
} from '../../storage';
import { DayData, DeedCompletion } from '../../types';
import { calculateStreak } from '../../utils/streakCalculator';
import { getAllDaysData } from '../../storage';

export default function HomeScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const [todayData, setTodayData] = useState<DayData | null>(null);
  const [streak, setStreak] = useState({ currentStreak: 0, bestStreak: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTodayData();
  }, []);

  const loadTodayData = async () => {
    const today = getTodayDate();
    let data = await getDayData(today);
    
    if (!data) {
      // Initialize today's data
      data = {
        date: today,
        deeds: DAILY_DEEDS.map(deed => ({
          deedId: deed.id,
          completed: false,
          timestamp: 0,
        })),
        progress: 0,
      };
      await saveDayData(data);
    }
    
    setTodayData(data);
    
    const streakData = await getStreakData();
    setStreak(streakData);
    setLoading(false);
  };

  const toggleDeed = async (deedId: string) => {
    if (!todayData) return;

    const updatedDeeds = todayData.deeds.map(deed => {
      if (deed.deedId === deedId) {
        return {
          ...deed,
          completed: !deed.completed,
          timestamp: !deed.completed ? Date.now() : 0,
        };
      }
      return deed;
    });

    const completedCount = updatedDeeds.filter(d => d.completed).length;
    const progress = (completedCount / DAILY_DEEDS.length) * 100;

    const newDayData: DayData = {
      ...todayData,
      deeds: updatedDeeds,
      progress,
    };

    setTodayData(newDayData);
    await saveDayData(newDayData);

    // Update streak
    const allData = await getAllDaysData();
    const newStreak = calculateStreak(allData, streak);
    setStreak(newStreak);
    await saveStreakData(newStreak);

    // Show motivational message
    const deed = updatedDeeds.find(d => d.deedId === deedId);
    if (deed?.completed) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      const message = MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)];
      
      setTimeout(() => {
        Alert.alert('Alhamdulillah! 🌟', message);
      }, 300);
    }
  };

  if (loading || !todayData) {
    return <View style={[styles.container, { backgroundColor: colors.background }]} />;
  }

  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good Morning' : currentHour < 18 ? 'Good Afternoon' : 'Good Evening';

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <View style={styles.greetingContainer}>
          <Text style={[styles.greeting, { color: colors.textSecondary }]}>{greeting}</Text>
          <Text style={[styles.assalamu, { color: colors.text }]}>Assalamu Alaikum 🤲</Text>
          <Text style={[styles.date, { color: colors.textSecondary }]}>
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </Text>
        </View>

        {/* Progress Circle */}
        <View style={styles.progressContainer}>
          <ProgressCircle progress={todayData.progress} />
        </View>

        {/* Streak Stats */}
        <View style={styles.statsRow}>
          <StatCard
            title="Current Streak"
            value={`${streak.currentStreak} 🔥`}
            icon="flame"
            color={colors.warning}
          />
          <StatCard
            title="Best Streak"
            value={`${streak.bestStreak} 🏆`}
            icon="trophy"
            color={colors.accent}
          />
        </View>

        {/* Daily Deeds */}
        <View style={styles.deedsContainer}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Today's Deeds</Text>
          {DAILY_DEEDS.map(deed => {
            const deedData = todayData.deeds.find(d => d.deedId === deed.id);
            return (
              <DeedItem
                key={deed.id}
                title={deed.title}
                icon={deed.icon}
                completed={deedData?.completed || false}
                onToggle={() => toggleDeed(deed.id)}
              />
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  greetingContainer: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 16,
    fontWeight: '500',
  },
  assalamu: {
    fontSize: 28,
    fontWeight: '700',
    marginTop: 4,
    marginBottom: 8,
  },
  date: {
    fontSize: 14,
    fontWeight: '500',
  },
  progressContainer: {
    alignItems: 'center',
    marginVertical: 24,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 24,
    marginHorizontal: -6,
  },
  deedsContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
  },
});
