import AsyncStorage from '@react-native-async-storage/async-storage';
import { GameHistory, AppSettings, PlayerStats } from '../types';

const HISTORY_KEY = '@cornhole:history';
const SETTINGS_KEY = '@cornhole:settings';
const STATS_KEY = '@cornhole:stats';

// === Game History ===

export async function loadHistory(): Promise<GameHistory[]> {
  try {
    const raw = await AsyncStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function saveGame(game: GameHistory): Promise<void> {
  try {
    const history = await loadHistory();
    history.unshift(game);
    // Keep last 200 games
    const trimmed = history.slice(0, 200);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(trimmed));
  } catch (e) {
    console.warn('Failed to save game:', e);
  }
}

// === Settings ===

export async function loadSettings(): Promise<AppSettings | null> {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.warn('Failed to save settings:', e);
  }
}

// === Player Stats ===

export async function loadPlayerStats(name: string): Promise<PlayerStats | null> {
  try {
    const raw = await AsyncStorage.getItem(`${STATS_KEY}:${name}`);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function savePlayerStats(name: string, stats: PlayerStats): Promise<void> {
  try {
    await AsyncStorage.setItem(`${STATS_KEY}:${name}`, JSON.stringify(stats));
  } catch (e) {
    console.warn('Failed to save stats:', e);
  }
}
