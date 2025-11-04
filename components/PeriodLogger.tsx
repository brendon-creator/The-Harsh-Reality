'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

interface PeriodLoggerProps {
  onClose: () => void;
  onLog: (start: string, end: string) => void;
}

export default function PeriodLogger({ onClose, onLog }: PeriodLoggerProps) {
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [useToday, setUseToday] = useState(false);

  const handleSubmit = () => {
    if (!start || !end) {
      alert('Please select both start and end dates');
      return;
    }
    onLog(start, end);
  };

  const handleUseToday = () => {
    const today = new Date().toISOString().split('T')[0];
    setStart(today);
    setEnd(today);
    setUseToday(true);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Log Period</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          {!useToday && (
            <button
              onClick={handleUseToday}
              className="w-full py-3 bg-blue-50 text-blue-700 rounded-lg font-medium hover:bg-blue-100"
            >
              Yes, today
            </button>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">
              Or pick dates
            </label>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">
                  First day
                </label>
                <input
                  type="date"
                  value={start}
                  onChange={(e) => {
                    setStart(e.target.value);
                    setUseToday(false);
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">
                  Last day
                </label>
                <input
                  type="date"
                  value={end}
                  onChange={(e) => {
                    setEnd(e.target.value);
                    setUseToday(false);
                  }}
                  min={start}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {start && end && (
              <p className="text-sm text-gray-600 mt-2">
                {Math.floor(
                  (new Date(end).getTime() - new Date(start).getTime()) /
                    (1000 * 60 * 60 * 24)
                ) + 1}{' '}
                days
              </p>
            )}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!start || !end}
            className="flex-1 bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Log Period
          </button>
        </div>
      </div>
    </div>
  );
}
