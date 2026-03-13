import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useColorScheme } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { Colors } from '../../constants/Colors';
import { getAllDaysData } from '../../storage';
import { DayData } from '../../types';
import { DAILY_DEEDS } from '../../constants/Deeds';

export default function HistoryScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const [markedDates, setMarkedDates] = useState<any>({});
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedDayData, setSelectedDayData] = useState<DayData | null>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const allData = await getAllDaysData();
    const marked: any = {};

    Object.keys(allData).forEach(date => {
      const dayData = allData[date];
      const completedCount = dayData.deeds.filter(d => d.completed).length;
      
      if (completedCount > 0) {
        marked[date] = {
          marked: true,
          dotColor: colors.accent,
          selected: false,
          selectedColor: colors.primary,
        };
      }
    });

    setMarkedDates(marked);
  };

  const handleDayPress = async (day: any) => {
    const allData = await getAllDaysData();
    const dayData = allData[day.dateString];
    
    setSelectedDate(day.dateString);
    setSelectedDayData(dayData || null);

    // Update marked dates to show selection
    const newMarked = { ...markedDates };
    Object.keys(newMarked).forEach(date => {
      newMarked[date].selected = date === day.dateString;
    });
    if (!newMarked[day.dateString]) {
      newMarked[day.dateString] = {
        selected: true,
        selectedColor: colors.primary,
      };
    } else {
      newMarked[day.dateString].selected = true;
    }
    setMarkedDates(newMarked);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Calendar
          markedDates={markedDates}
          onDayPress={handleDayPress}
          theme={{
            backgroundColor: colors.background,
            calendarBackground: colors.card,
            textSectionTitleColor: colors.textSecondary,
            selectedDayBackgroundColor: colors.primary,
            selectedDayTextColor: '#ffffff',
            todayTextColor: colors.accent,
            dayTextColor: colors.text,
            textDisabledColor: colors.textSecondary,
            dotColor: colors.accent,
            selectedDotColor: '#ffffff',
            arrowColor: colors.primary,
            monthTextColor: colors.text,
            textDayFontWeight: '500',
            textMonthFontWeight: '700',
            textDayHeaderFontWeight: '600',
          }}
          style={styles.calendar}
        />

        {selectedDate && (
          <View style={[styles.detailsContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.detailsTitle, { color: colors.text }]}>
              {new Date(selectedDate).toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </Text>

            {selectedDayData ? (
              <>
                <Text style={[styles.progressText, { color: colors.accent }]}>
                  {Math.round(selectedDayData.progress)}% Complete
                </Text>
                <View style={styles.deedsList}>
                  {DAILY_DEEDS.map(deed => {
                    const deedData = selectedDayData.deeds.find(d => d.deedId === deed.id);
                    const completed = deedData?.completed || false;
                    return (
                      <View key={deed.id} style={styles.deedRow}>
                        <Text style={styles.deedIcon}>{completed ? '✅' : '⬜'}</Text>
                        <Text style={[styles.deedTitle, { color: colors.text }]}>{deed.title}</Text>
                      </View>
                    );
                  })}
                </View>
              </>
            ) : (
              <Text style={[styles.noDataText, { color: colors.textSecondary }]}>
                No deeds recorded for this day
              </Text>
            )}
          </View>
        )}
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
  calendar: {
    borderRadius: 16,
    marginBottom: 20,
  },
  detailsContainer: {
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  progressText: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
  },
  deedsList: {
    gap: 12,
  },
  deedRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deedIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  deedTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  noDataText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
});
