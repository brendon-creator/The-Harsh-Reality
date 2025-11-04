'use client';

import { PhaseType } from '@/lib/types';
import { PhaseContent } from '@/lib/types';
import { Calendar, Settings as SettingsIcon } from 'lucide-react';

interface DayViewProps {
  cycleDay: number;
  totalCycleDays: number;
  phase: PhaseType;
  phaseContent: PhaseContent;
  nextPeriodDate: Date;
  ovulationDate: Date;
  onShowCalendar: () => void;
  onShowSettings: () => void;
  onLogPeriod: () => void;
}

export default function DayView({
  cycleDay,
  totalCycleDays,
  phase,
  phaseContent,
  nextPeriodDate,
  ovulationDate,
  onShowCalendar,
  onShowSettings,
  onLogPeriod,
}: DayViewProps) {
  const formatDate = (date: Date) => {
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const day = date.getDate();
    return `${month} ${day}`;
  };

  const daysUntilNextPeriod = Math.ceil(
    (nextPeriodDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  const getEnergyColor = () => {
    if (phaseContent.energy.includes('High') || phaseContent.energy.includes('Peak'))
      return 'text-green-600';
    if (phaseContent.energy.includes('Lowest')) return 'text-red-600';
    return 'text-yellow-600';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <div>
            <div className="text-sm text-gray-500">
              DAY {cycleDay} / {totalCycleDays}
            </div>
            <h1 className="text-2xl font-bold">{phaseContent.name.toUpperCase()}</h1>
          </div>
          <button
            onClick={onShowSettings}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <SettingsIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto p-4 space-y-6 pb-24">
        {/* Energy & Mode */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <div className="space-y-2">
            <div>
              <span className="text-sm text-gray-600">ENERGY: </span>
              <span className={`font-medium ${getEnergyColor()}`}>
                {phaseContent.energy}
              </span>
            </div>
            <div>
              <span className="text-sm text-gray-600">MODE: </span>
              <span className="font-medium">{phaseContent.mode}</span>
            </div>
          </div>
        </div>

        {/* Warning */}
        {phaseContent.warning && (
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <p className="text-sm font-medium text-orange-900">
              {phaseContent.warning}
            </p>
          </div>
        )}

        {/* Sexual */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h2 className="font-bold mb-3">SEXUAL</h2>
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-medium">Libido:</span>{' '}
              {phaseContent.sexual.libido}
            </p>
            <p>
              <span className="font-medium">Arousal:</span>{' '}
              {phaseContent.sexual.arousalType}
            </p>
            <p>
              <span className="font-medium">Physical:</span>{' '}
              {phaseContent.sexual.physical}
            </p>
            <p>
              <span className="font-medium">Approach:</span>{' '}
              {phaseContent.sexual.initiation}
            </p>
          </div>
        </div>

        {/* DO */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h2 className="font-bold mb-3 text-green-700">DO</h2>
          <ul className="space-y-2">
            {phaseContent.do.map((item, index) => (
              <li key={index} className="text-sm flex items-start">
                <span className="text-green-600 mr-2">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* DON'T */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h2 className="font-bold mb-3 text-red-700">AVOID</h2>
          <ul className="space-y-2">
            {phaseContent.dont.map((item, index) => (
              <li key={index} className="text-sm flex items-start">
                <span className="text-red-600 mr-2">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Timing */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h2 className="font-bold mb-3">TIMING</h2>
          <div className="space-y-2 text-sm">
            <p>
              <span className="font-medium">Good for:</span>{' '}
              {phaseContent.timing.goodFor}
            </p>
            <p>
              <span className="font-medium">Bad for:</span>{' '}
              {phaseContent.timing.badFor}
            </p>
          </div>
        </div>

        {/* Predictions */}
        <div className="bg-gray-100 rounded-lg p-4 text-sm space-y-1">
          <p>
            <span className="font-medium">Next Period:</span>{' '}
            {formatDate(nextPeriodDate)} ({daysUntilNextPeriod} days)
          </p>
          <p>
            <span className="font-medium">Ovulation:</span>{' '}
            {formatDate(ovulationDate)}
          </p>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-2xl mx-auto flex gap-3">
          <button
            onClick={onShowCalendar}
            className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Calendar className="w-5 h-5" />
            <span className="font-medium">Calendar</span>
          </button>
          <button
            onClick={onLogPeriod}
            className="flex-1 py-3 bg-black text-white rounded-lg font-medium hover:bg-gray-800"
          >
            Log Period
          </button>
        </div>
      </div>
    </div>
  );
}
