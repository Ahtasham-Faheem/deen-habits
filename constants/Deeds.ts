export interface Deed {
  id: string;
  title: string;
  icon: string;
  category: 'prayer' | 'quran' | 'charity' | 'kindness' | 'dhikr';
}

export const DAILY_DEEDS: Deed[] = [
  { id: 'fajr', title: 'Fajr Prayer', icon: 'sunrise', category: 'prayer' },
  { id: 'dhuhr', title: 'Dhuhr Prayer', icon: 'sunny', category: 'prayer' },
  { id: 'asr', title: 'Asr Prayer', icon: 'partly-sunny', category: 'prayer' },
  { id: 'maghrib', title: 'Maghrib Prayer', icon: 'sunset', category: 'prayer' },
  { id: 'isha', title: 'Isha Prayer', icon: 'moon', category: 'prayer' },
  { id: 'quran', title: 'Read Quran', icon: 'book', category: 'quran' },
  { id: 'dhikr', title: 'Dhikr', icon: 'heart', category: 'dhikr' },
  { id: 'charity', title: 'Charity', icon: 'gift', category: 'charity' },
  { id: 'help', title: 'Help Someone', icon: 'people', category: 'kindness' },
  { id: 'smile', title: 'Smile / Kindness', icon: 'happy', category: 'kindness' },
];

export const MOTIVATIONAL_MESSAGES = [
  "May Allah reward you! 🤲",
  "A small deed can bring great blessings ✨",
  "Allah loves consistency in good deeds 💚",
  "Your effort is seen by Allah 🌟",
  "Keep going, you're doing amazing! 💪",
  "Every good deed is a step closer to Jannah 🌺",
  "Alhamdulillah for this blessing 🙏",
  "Your dedication inspires others 💫",
];
