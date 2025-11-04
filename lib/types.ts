export interface Period {
  id: string;
  start: string;
  end?: string;
  length?: number;
}

export interface CycleData {
  periods: Period[];
  calculated: {
    averageCycleLength: number;
    averagePeriodLength: number;
    standardDeviation: number;
    lastCalculated: string;
  };
  settings: {
    pmsIntensity: 'mild' | 'moderate' | 'severe';
    firstSetupComplete: boolean;
    lastPeriodLogged?: string;
  };
}

export type PhaseType =
  | 'MENSTRUAL'
  | 'EARLY_FOLLICULAR'
  | 'LATE_FOLLICULAR'
  | 'OVULATORY'
  | 'EARLY_LUTEAL'
  | 'MID_LUTEAL'
  | 'LATE_LUTEAL';

export interface PhaseContent {
  name: string;
  dayRange: string;
  mode: string;
  biology: {
    hormones: string;
    effects: string;
  };
  energy: string;
  emotional: string[];
  sexual: {
    libido: string;
    arousalType: string;
    physical: string;
    preferences: string;
    initiation: string;
    notes: string;
  };
  do: string[];
  dont: string[];
  timing: {
    goodFor: string;
    badFor: string;
  };
  warning?: string;
  fertility?: string;
}
