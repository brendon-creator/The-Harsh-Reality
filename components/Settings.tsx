'use client';

import { X } from 'lucide-react';
import { useState } from 'react';
import { CycleData } from '@/lib/types';

interface SettingsProps {
  settings: CycleData['settings'];
  calculated: CycleData['calculated'];
  periodsCount: number;
  onClose: () => void;
  onUpdatePMS: (intensity: 'mild' | 'moderate' | 'severe') => void;
  onClearData: () => void;
}

export default function Settings({
  settings,
  calculated,
  periodsCount,
  onClose,
  onUpdatePMS,
  onClearData,
}: SettingsProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleClear = () => {
    if (showConfirm) {
      onClearData();
    } else {
      setShowConfirm(true);
    }
  };

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-auto">
      <div className="max-w-2xl mx-auto p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Settings</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cycle Data */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-medium mb-3">Cycle Data</h3>
          <div className="space-y-2 text-sm">
            <div>
              <span className="text-gray-600">Average cycle:</span>{' '}
              <span className="font-medium">{calculated.averageCycleLength} days</span>
            </div>
            <div>
              <span className="text-gray-600">Average period:</span>{' '}
              <span className="font-medium">
                {calculated.averagePeriodLength} days
              </span>
            </div>
            <div>
              <span className="text-gray-600">Based on:</span>{' '}
              <span className="font-medium">
                {periodsCount} {periodsCount === 1 ? 'cycle' : 'cycles'}
              </span>
            </div>
          </div>
        </div>

        {/* Adjustments */}
        <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
          <h3 className="font-medium mb-4">Adjustments</h3>
          <div>
            <label className="block text-sm font-medium mb-3">
              PMS typically starts:
            </label>
            <div className="space-y-2">
              {[
                { value: 'moderate', label: 'Day 25 (Standard)' },
                { value: 'severe', label: 'Day 21 (Earlier/Longer)' },
                { value: 'mild', label: 'Barely noticeable' },
              ].map((option) => (
                <label
                  key={option.value}
                  className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
                >
                  <input
                    type="radio"
                    name="pms"
                    value={option.value}
                    checked={settings.pmsIntensity === option.value}
                    onChange={(e) =>
                      onUpdatePMS(
                        e.target.value as 'mild' | 'moderate' | 'severe'
                      )
                    }
                    className="w-4 h-4"
                  />
                  <span className="text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* App Info */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-medium mb-3">App</h3>
          <div className="space-y-3 text-sm">
            <button className="text-left hover:underline">About this guide</button>
            <br />
            <button className="text-left hover:underline">Privacy policy</button>
            <br />
            <button
              onClick={handleClear}
              className={`text-left ${
                showConfirm ? 'text-red-600 font-medium' : 'text-red-600'
              } hover:underline`}
            >
              {showConfirm ? 'Click again to confirm clear all data' : 'Clear all data'}
            </button>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500">
            Version 1.0
          </div>
        </div>

        {/* Privacy Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
          <p className="text-blue-900">
            <strong>Privacy:</strong> All data is stored locally on your device. Nothing
            is sent to any server.
          </p>
        </div>
      </div>
    </div>
  );
}
