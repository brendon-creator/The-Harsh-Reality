import { CycleData, Period } from './types';
import {
  calculateAverageCycleLength,
  calculateAveragePeriodLength,
} from './phaseCalculator';

const STORAGE_KEY = 'cycle-partner-data';

const defaultData: CycleData = {
  periods: [],
  calculated: {
    averageCycleLength: 28,
    averagePeriodLength: 5,
    standardDeviation: 0,
    lastCalculated: new Date().toISOString(),
  },
  settings: {
    pmsIntensity: 'moderate',
    firstSetupComplete: false,
  },
};

export function getCycleData(): CycleData {
  if (typeof window === 'undefined') return defaultData;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultData;

    const data = JSON.parse(stored) as CycleData;
    return data;
  } catch (error) {
    console.error('Error reading cycle data:', error);
    return defaultData;
  }
}

export function saveCycleData(data: CycleData): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving cycle data:', error);
  }
}

export function addPeriod(start: string, end?: string): CycleData {
  const data = getCycleData();

  const newPeriod: Period = {
    id: Date.now().toString(),
    start,
    end,
    length: end
      ? Math.floor(
          (new Date(end).getTime() - new Date(start).getTime()) /
            (1000 * 60 * 60 * 24)
        ) + 1
      : undefined,
  };

  // Check if this period overlaps with an existing one
  const existingIndex = data.periods.findIndex(
    (p) => p.start === start || (p.end && p.end >= start)
  );

  if (existingIndex >= 0) {
    // Update existing period
    data.periods[existingIndex] = { ...data.periods[existingIndex], ...newPeriod };
  } else {
    // Add new period and sort by date (most recent first)
    data.periods = [newPeriod, ...data.periods].sort(
      (a, b) => new Date(b.start).getTime() - new Date(a.start).getTime()
    );
  }

  // Recalculate averages
  data.calculated = {
    averageCycleLength: calculateAverageCycleLength(data.periods),
    averagePeriodLength: calculateAveragePeriodLength(data.periods),
    standardDeviation: 0,
    lastCalculated: new Date().toISOString(),
  };

  data.settings.lastPeriodLogged = start;

  saveCycleData(data);
  return data;
}

export function updateSettings(
  settings: Partial<CycleData['settings']>
): CycleData {
  const data = getCycleData();
  data.settings = { ...data.settings, ...settings };
  saveCycleData(data);
  return data;
}

export function clearAllData(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}

export function getLatestPeriod(): Period | null {
  const data = getCycleData();
  return data.periods[0] || null;
}
