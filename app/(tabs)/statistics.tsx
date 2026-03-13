import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { useColorScheme } from 'react-native';
import { LineChart, BarChart } from 'react-native-chart-kit';
import { Colors } from '../../constants/Colors';
import { StatCard } from '../../components/StatCard';
import { getAllDaysData, getStreakData } from '../../storage';
import { DayData } from '../../types';

const screenWidth = Dimensions.get('window').width;

export default function StatisticsScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const [totalDeeds, setTotalDeeds] = useState(0);
  const [weeklyData, setWeeklyData] = useState<number[]>([]);
  const [monthlyData, setMonthlyData] = useState<number[]>([]);
  const [streak, setStreak] = useState({ currentStreak: 0, bestStreak: 0 });

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    const allData = await getAllDaysData();
    const streakData = await getStreakData();
    setStreak(streakData);

    // Calculate total deeds
    let total = 0;
    Object.values(allData).forEach((day: DayData) => {
      total += day.deeds.filter(d => d.completed).length;
    });
    setTotalDeeds(total);

    // Calculate weekly progress (last 7 days)
    const weekly = getLast7DaysProgress(allData);
    setWeeklyData(weekly);

    // Calculate monthly progress (last 4 weeks)
    const monthly = getLast4WeeksProgress(allData);
    setMonthlyData(monthly);
  };

  const getLast7DaysProgress = (allData: Record<string, DayData>): number[] => {
    const data: number[] = [];
    for (let i = 6; i >= 0; i--) {
      const date = getDateDaysAgo(i);
      const dayData = allData[date];
      data.push(dayData ? dayData.progress : 0);
    }
    return data;
  };

  const getLast4WeeksProgress = (allData: Record<string, DayData>): number[] => {
    const data: number[] = [];
    for (let week = 3; week >= 0; week--) {
      let weekTotal = 0;
      let weekDays = 0;
      for (let day = 0; day < 7; day++) {
        const date = getDateDaysAgo(week * 7 + day);
        const dayData = allData[date];
        if (dayData) {
          weekTotal += dayData.progress;
          weekDays++;
        }
      }
      data.push(weekDays > 0 ? weekTotal / weekDays : 0);
    }
    return data.reverse();
  };

  const getDateDaysAgo = (daysAgo: number): string => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split('T')[0];
  };

  const chartConfig = {
    backgroundColor: colors.card,
    backgroundGradientFrom: colors.card,
    backgroundGradientTo: colors.card,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(212, 175, 55, ${opacity})`,
    labelColor: (opacity = 1) => colors.textSecondary,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: colors.accent,
    },
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Overview Stats */}
        <View style={styles.statsRow}>
          <StatCard
            title="Total Deeds"
            value={totalDeeds}
            icon="checkmark-circle"
            color={colors.success}
          />
          <StatCard
            title="Current Streak"
            value={`${streak.currentStreak}🔥`}
            icon="flame"
            color={colors.warning}
          />
        </View>

        <View style={styles.statsRow}>
          <StatCard
            title="Best Streak"
            value={`${streak.bestStreak}🏆`}
            icon="trophy"
            color={colors.accent}
          />
          <StatCard
            title="This Week"
            value={`${Math.round(weeklyData.reduce((a, b) => a + b, 0) / 7)}%`}
            icon="trending-up"
            color={colors.primary}
          />
        </View>

        {/* Weekly Progress Chart */}
        <View style={styles.chartContainer}>
          <Text style={[styles.chartTitle, { color: colors.text }]}>Last 7 Days</Text>
          <LineChart
            data={{
              labels: ['6d', '5d', '4d', '3d', '2d', '1d', 'Today'],
              datasets: [{ data: weeklyData.length > 0 ? weeklyData : [0, 0, 0, 0, 0, 0, 0] }],
            }}
            width={screenWidth - 40}
            height={220}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
          />
        </View>

        {/* Monthly Progress Chart */}
        <View style={styles.chartContainer}>
          <Text style={[styles.chartTitle, { color: colors.text }]}>Last 4 Weeks</Text>
          <BarChart
            data={{
              labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
              datasets: [{ data: monthlyData.length > 0 ? monthlyData : [0, 0, 0, 0] }],
            }}
            width={screenWidth - 40}
            height={220}
            chartConfig={chartConfig}
            style={styles.chart}
            yAxisSuffix="%"
          />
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
  statsRow: {
    flexDirection: 'row',
    marginBottom: 16,
    marginHorizontal: -6,
  },
  chartContainer: {
    marginBottom: 24,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  chart: {
    borderRadius: 16,
  },
});
