# Deen Habits - Islamic Good Deeds Tracker

A beautiful and motivating mobile app to track daily Islamic habits and good deeds.

## Features

✅ **Daily Deeds Tracking**
- Track 10 daily Islamic habits (5 prayers, Quran, Dhikr, Charity, Kindness)
- Beautiful checkbox animations with haptic feedback
- Real-time progress calculation

🔥 **Streak System**
- Track current and best streaks
- Motivational messages on completion
- Visual streak indicators

📊 **Statistics & Analytics**
- Weekly progress charts
- Monthly progress overview
- Total deeds counter
- Visual data representation

📅 **History Calendar**
- Calendar view of past days
- Detailed view of completed deeds per day
- Visual indicators for active days

⚙️ **Settings & Customization**
- Daily reminder notifications
- Light/Dark theme support
- Data reset option

## Installation

1. Navigate to the deen-habits folder:
```bash
cd deen-habits
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npx expo start
```

4. Run on your device:
- Press `a` for Android
- Press `i` for iOS (Mac only)
- Scan QR code with Expo Go app

## Tech Stack

- **Framework**: Expo + React Native
- **Language**: TypeScript
- **Navigation**: Expo Router
- **Storage**: AsyncStorage
- **Charts**: react-native-chart-kit
- **Calendar**: react-native-calendars
- **Icons**: @expo/vector-icons
- **Notifications**: expo-notifications
- **Haptics**: expo-haptics

## Project Structure

```
deen-habits/
├── app/                    # Expo Router screens
│   ├── (tabs)/            # Tab navigation screens
│   │   ├── index.tsx      # Home screen
│   │   ├── statistics.tsx # Statistics screen
│   │   ├── history.tsx    # History calendar
│   │   └── settings.tsx   # Settings screen
│   └── _layout.tsx        # Root layout
├── components/            # Reusable components
│   ├── DeedItem.tsx      # Individual deed item
│   ├── ProgressCircle.tsx # Circular progress indicator
│   └── StatCard.tsx      # Statistics card
├── constants/            # App constants
│   ├── Colors.ts         # Color scheme
│   └── Deeds.ts          # Deeds definitions
├── storage/              # AsyncStorage utilities
│   └── index.ts          # Storage functions
├── types/                # TypeScript types
│   └── index.ts          # Type definitions
├── utils/                # Utility functions
│   ├── streakCalculator.ts # Streak logic
│   └── notifications.ts    # Notification helpers
└── app.json              # Expo configuration
```

## Color Scheme

### Light Mode
- Primary: #1B4332 (Dark Green)
- Accent: #D4AF37 (Gold)
- Background: #F8F9FA (Light Gray)

### Dark Mode
- Primary: #2D6A4F (Green)
- Accent: #D4AF37 (Gold)
- Background: #0A0E1A (Dark Blue)

## Features in Detail

### Home Dashboard
- Greeting message with current time
- Today's date display
- Circular progress indicator
- Current and best streak cards
- List of 10 daily deeds with toggle functionality
- Motivational messages on completion

### Statistics Screen
- Total deeds completed
- Current and best streak
- Weekly average
- Last 7 days line chart
- Last 4 weeks bar chart

### History Screen
- Interactive calendar
- Marked dates with completed deeds
- Detailed view of selected day
- List of completed/incomplete deeds per day

### Settings Screen
- Toggle daily reminder notifications
- Reset all progress data
- App information and version
- Inspirational Islamic quote

## Data Storage

All data is stored locally using AsyncStorage:
- Daily deeds completion status
- Streak data (current and best)
- User settings (notifications, theme)
- Historical data for calendar view

## Notifications

The app can send daily reminders to encourage users to complete their deeds. Notifications require user permission and can be enabled/disabled in settings.

## Performance

- Fast loading with efficient data storage
- Smooth animations using React Native Animated API
- Optimized chart rendering
- Offline-first architecture

## Future Enhancements

- Custom deed creation
- Multiple reminder times
- Export data feature
- Social sharing
- Widget support
- Prayer time integration

## License

MIT License - Feel free to use and modify for personal or commercial projects.

## Credits

Built with ❤️ for the Muslim community.

May Allah accept all our good deeds. Ameen.
