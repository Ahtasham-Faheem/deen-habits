import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity, Alert } from 'react-native';
import { useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { getUserSettings, saveUserSettings, resetAllData } from '../../storage';
import { requestNotificationPermissions, scheduleDailyReminder, cancelAllNotifications } from '../../utils/notifications';
import { UserSettings } from '../../types';

export default function SettingsScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  const [settings, setSettings] = useState<UserSettings>({
    notificationsEnabled: false,
    theme: 'auto',
    reminderTime: '09:00',
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const userSettings = await getUserSettings();
    setSettings(userSettings);
  };

  const toggleNotifications = async (value: boolean) => {
    if (value) {
      const granted = await requestNotificationPermissions();
      if (granted) {
        const [hour, minute] = settings.reminderTime.split(':').map(Number);
        await scheduleDailyReminder(hour, minute);
        const newSettings = { ...settings, notificationsEnabled: true };
        setSettings(newSettings);
        await saveUserSettings(newSettings);
      } else {
        Alert.alert('Permission Denied', 'Please enable notifications in your device settings.');
      }
    } else {
      await cancelAllNotifications();
      const newSettings = { ...settings, notificationsEnabled: false };
      setSettings(newSettings);
      await saveUserSettings(newSettings);
    }
  };

  const handleResetData = () => {
    Alert.alert(
      'Reset All Data',
      'Are you sure you want to reset all your progress? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            await resetAllData();
            Alert.alert('Success', 'All data has been reset.');
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Notifications</Text>
          
          <View style={[styles.settingRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.settingInfo}>
              <Ionicons name="notifications" size={24} color={colors.primary} />
              <View style={styles.settingText}>
                <Text style={[styles.settingTitle, { color: colors.text }]}>Daily Reminders</Text>
                <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                  Get reminded to complete your deeds
                </Text>
              </View>
            </View>
            <Switch
              value={settings.notificationsEnabled}
              onValueChange={toggleNotifications}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={settings.notificationsEnabled ? colors.accent : colors.textSecondary}
            />
          </View>
        </View>

        {/* Data Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Data</Text>
          
          <TouchableOpacity
            style={[styles.settingRow, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={handleResetData}
          >
            <View style={styles.settingInfo}>
              <Ionicons name="trash" size={24} color={colors.error} />
              <View style={styles.settingText}>
                <Text style={[styles.settingTitle, { color: colors.error }]}>Reset All Data</Text>
                <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
                  Clear all progress and start fresh
                </Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={24} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>About</Text>
          
          <View style={[styles.aboutCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.appName, { color: colors.text }]}>Deen Habits</Text>
            <Text style={[styles.appVersion, { color: colors.textSecondary }]}>Version 1.0.0</Text>
            <Text style={[styles.appDescription, { color: colors.textSecondary }]}>
              Track your daily good deeds and build consistent Islamic habits. May Allah accept all your efforts.
            </Text>
            <Text style={[styles.appQuote, { color: colors.accent }]}>
              "The most beloved deeds to Allah are those that are most consistent, even if they are small." - Prophet Muhammad ﷺ
            </Text>
          </View>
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
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 16,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 14,
  },
  aboutCard: {
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
  },
  appName: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 14,
    marginBottom: 16,
  },
  appDescription: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
  },
  appQuote: {
    fontSize: 14,
    fontStyle: 'italic',
    lineHeight: 20,
  },
});
