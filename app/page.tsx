'use client';

import { useEffect, useState } from 'react';
import Onboarding from '@/components/Onboarding';
import DayView from '@/components/DayView';
import CalendarView from '@/components/CalendarView';
import PeriodLogger from '@/components/PeriodLogger';
import Settings from '@/components/Settings';
import {
  getCycleData,
  addPeriod,
  updateSettings,
  clearAllData,
  getLatestPeriod,
} from '@/lib/storage';
import {
  getCurrentCycleDay,
  getCurrentPhase,
  predictNextPeriod,
  predictOvulation,
} from '@/lib/phaseCalculator';
import { getPhaseGuidance } from '@/lib/phaseContent';
import { CycleData } from '@/lib/types';

export default function Home() {
  const [cycleData, setCycleData] = useState<CycleData | null>(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showPeriodLogger, setShowPeriodLogger] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const data = getCycleData();
    setCycleData(data);
    setShowOnboarding(!data.settings.firstSetupComplete);
  }, []);

  const refreshData = () => {
    const data = getCycleData();
    setCycleData(data);
  };

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    refreshData();
  };

  const handleLogPeriod = (start: string, end: string) => {
    addPeriod(start, end);
    setShowPeriodLogger(false);
    refreshData();
  };

  const handleUpdatePMS = (intensity: 'mild' | 'moderate' | 'severe') => {
    updateSettings({ pmsIntensity: intensity });
    refreshData();
  };

  const handleClearData = () => {
    if (confirm('Are you sure? This will delete all period data.')) {
      clearAllData();
      setShowSettings(false);
      setShowOnboarding(true);
      refreshData();
    }
  };

  if (!mounted || !cycleData) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (showOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const latestPeriod = getLatestPeriod();
  if (!latestPeriod) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const cycleDay = getCurrentCycleDay(latestPeriod.start);
  const phase = getCurrentPhase(
    cycleDay,
    cycleData.calculated.averageCycleLength,
    cycleData.calculated.averagePeriodLength
  );
  const phaseContent = getPhaseGuidance(phase, cycleData.settings.pmsIntensity);
  const nextPeriod = predictNextPeriod(
    latestPeriod.start,
    cycleData.calculated.averageCycleLength
  );
  const ovulation = predictOvulation(
    latestPeriod.start,
    cycleData.calculated.averageCycleLength
  );

  return (
    <>
      <DayView
        cycleDay={cycleDay}
        totalCycleDays={cycleData.calculated.averageCycleLength}
        phase={phase}
        phaseContent={phaseContent}
        nextPeriodDate={nextPeriod}
        ovulationDate={ovulation}
        onShowCalendar={() => setShowCalendar(true)}
        onShowSettings={() => setShowSettings(true)}
        onLogPeriod={() => setShowPeriodLogger(true)}
      />

      {showCalendar && (
        <CalendarView
          periods={cycleData.periods}
          onClose={() => setShowCalendar(false)}
          onAddPeriod={() => {
            setShowCalendar(false);
            setShowPeriodLogger(true);
          }}
          averageCycleLength={cycleData.calculated.averageCycleLength}
          lastPeriodStart={latestPeriod.start}
        />
      )}

      {showPeriodLogger && (
        <PeriodLogger
          onClose={() => setShowPeriodLogger(false)}
          onLog={handleLogPeriod}
        />
      )}

      {showSettings && (
        <Settings
          settings={cycleData.settings}
          calculated={cycleData.calculated}
          periodsCount={cycleData.periods.length}
          onClose={() => setShowSettings(false)}
          onUpdatePMS={handleUpdatePMS}
          onClearData={handleClearData}
        />
      )}
    </>
  );
}
