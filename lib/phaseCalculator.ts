import { PhaseType, Period } from './types';

export function getCurrentCycleDay(lastPeriodStart: string): number {
  const today = new Date();
  const start = new Date(lastPeriodStart);
  const diffTime = Math.abs(today.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export function getCurrentPhase(
  cycleDay: number,
  cycleLength: number,
  periodLength: number
): PhaseType {
  // Ovulation is typically 14 days before next period (luteal phase constant)
  const ovulationDay = cycleLength - 14;

  // Phase boundaries
  if (cycleDay <= periodLength) {
    return 'MENSTRUAL';
  }

  if (cycleDay <= ovulationDay - 4) {
    return 'EARLY_FOLLICULAR';
  }

  if (cycleDay <= ovulationDay - 1) {
    return 'LATE_FOLLICULAR';
  }

  if (cycleDay === ovulationDay || cycleDay === ovulationDay + 1) {
    return 'OVULATORY';
  }

  if (cycleDay <= ovulationDay + 6) {
    return 'EARLY_LUTEAL';
  }

  if (cycleDay <= cycleLength - 4) {
    return 'MID_LUTEAL';
  }

  return 'LATE_LUTEAL'; // Days 25-28 (or equivalent)
}

export function predictNextPeriod(
  lastPeriodStart: string,
  averageCycleLength: number
): Date {
  const start = new Date(lastPeriodStart);
  start.setDate(start.getDate() + averageCycleLength);
  return start;
}

export function predictOvulation(
  lastPeriodStart: string,
  averageCycleLength: number
): Date {
  const start = new Date(lastPeriodStart);
  const ovulationDay = averageCycleLength - 14;
  start.setDate(start.getDate() + ovulationDay);
  return start;
}

export function calculateAverageCycleLength(periods: Period[]): number {
  if (periods.length < 2) return 28; // Default

  const cycleLengths: number[] = [];
  for (let i = 1; i < periods.length; i++) {
    const prev = new Date(periods[i - 1].start);
    const curr = new Date(periods[i].start);
    const diff = Math.floor((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
    cycleLengths.push(diff);
  }

  const avg = cycleLengths.reduce((a, b) => a + b, 0) / cycleLengths.length;
  return Math.round(avg);
}

export function calculateAveragePeriodLength(periods: Period[]): number {
  const completePeriods = periods.filter((p) => p.end);
  if (completePeriods.length === 0) return 5; // Default

  const avg =
    completePeriods.reduce((sum, p) => sum + (p.length || 0), 0) /
    completePeriods.length;
  return Math.round(avg);
}

export function getDaysUntilNextPeriod(
  lastPeriodStart: string,
  averageCycleLength: number
): number {
  const nextPeriod = predictNextPeriod(lastPeriodStart, averageCycleLength);
  const today = new Date();
  const diffTime = nextPeriod.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}
