'use client';

import { useState } from 'react';
import { addPeriod, updateSettings } from '@/lib/storage';

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [lastPeriodStart, setLastPeriodStart] = useState('');
  const [lastPeriodEnd, setLastPeriodEnd] = useState('');
  const [previousPeriodStart, setPreviousPeriodStart] = useState('');
  const [previousPeriodEnd, setPreviousPeriodEnd] = useState('');

  const handleContinueFirstPeriod = () => {
    if (!lastPeriodStart || !lastPeriodEnd) {
      alert('Please select both start and end dates');
      return;
    }
    setStep(2);
  };

  const handleComplete = () => {
    // Add the last period
    addPeriod(lastPeriodStart, lastPeriodEnd);

    // Add previous period if provided
    if (previousPeriodStart && previousPeriodEnd) {
      addPeriod(previousPeriodStart, previousPeriodEnd);
    }

    // Mark setup as complete
    updateSettings({ firstSetupComplete: true });

    onComplete();
  };

  const handleSkip = () => {
    // Add just the last period
    addPeriod(lastPeriodStart, lastPeriodEnd);
    updateSettings({ firstSetupComplete: true });
    onComplete();
  };

  if (step === 1) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold text-center mb-2">
            Partner's Guide to Her Cycle
          </h1>
          <p className="text-gray-600 text-center mb-8">
            Understand her hormonal rhythm
            <br />
            Know when she needs what
          </p>

          <div className="space-y-4 mb-8">
            <div>
              <label className="block text-sm font-medium mb-2">
                When was her last period?
              </label>
              <div className="space-y-2">
                <div>
                  <label className="block text-xs text-gray-600 mb-1">
                    First day
                  </label>
                  <input
                    type="date"
                    value={lastPeriodStart}
                    onChange={(e) => setLastPeriodStart(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-600 mb-1">
                    Last day
                  </label>
                  <input
                    type="date"
                    value={lastPeriodEnd}
                    onChange={(e) => setLastPeriodEnd(e.target.value)}
                    min={lastPeriodStart}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              {lastPeriodStart && lastPeriodEnd && (
                <p className="text-sm text-gray-600 mt-2">
                  {Math.floor(
                    (new Date(lastPeriodEnd).getTime() -
                      new Date(lastPeriodStart).getTime()) /
                      (1000 * 60 * 60 * 24)
                  ) + 1}{' '}
                  days
                </p>
              )}
            </div>
          </div>

          <button
            onClick={handleContinueFirstPeriod}
            disabled={!lastPeriodStart || !lastPeriodEnd}
            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <h2 className="text-2xl font-bold mb-2">
          When was the period before that?
        </h2>
        <p className="text-gray-600 mb-6 text-sm">
          (Optional - improves accuracy)
        </p>

        <div className="space-y-4 mb-8">
          <div>
            <label className="block text-xs text-gray-600 mb-1">
              First day
            </label>
            <input
              type="date"
              value={previousPeriodStart}
              onChange={(e) => setPreviousPeriodStart(e.target.value)}
              max={lastPeriodStart}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-600 mb-1">Last day</label>
            <input
              type="date"
              value={previousPeriodEnd}
              onChange={(e) => setPreviousPeriodEnd(e.target.value)}
              min={previousPeriodStart}
              max={lastPeriodStart}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleSkip}
            className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50"
          >
            Skip
          </button>
          <button
            onClick={handleComplete}
            disabled={!previousPeriodStart || !previousPeriodEnd}
            className="flex-1 bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
