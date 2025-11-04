'use client';

import { ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { Period } from '@/lib/types';

interface CalendarViewProps {
  periods: Period[];
  onClose: () => void;
  onAddPeriod: () => void;
  averageCycleLength: number;
  lastPeriodStart: string;
}

export default function CalendarView({
  periods,
  onClose,
  onAddPeriod,
  averageCycleLength,
  lastPeriodStart,
}: CalendarViewProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const isPeriodDay = (date: Date): boolean => {
    const dateStr = date.toISOString().split('T')[0];
    return periods.some((period) => {
      const start = new Date(period.start);
      const end = period.end ? new Date(period.end) : start;
      return date >= start && date <= end;
    });
  };

  const isOvulationDay = (date: Date): boolean => {
    const lastStart = new Date(lastPeriodStart);
    const ovulationDate = new Date(lastStart);
    ovulationDate.setDate(ovulationDate.getDate() + (averageCycleLength - 14));

    return date.toDateString() === ovulationDate.toDateString();
  };

  const isPMSDay = (date: Date): boolean => {
    const lastStart = new Date(lastPeriodStart);
    const pmsStart = new Date(lastStart);
    pmsStart.setDate(pmsStart.getDate() + (averageCycleLength - 4));

    const nextPeriod = new Date(lastStart);
    nextPeriod.setDate(nextPeriod.getDate() + averageCycleLength);

    return date >= pmsStart && date < nextPeriod;
  };

  const renderCalendar = () => {
    const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(<div key={`empty-${i}`} className="aspect-square" />);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        day
      );
      const isPeriod = isPeriodDay(date);
      const isOvulation = isOvulationDay(date);
      const isPMS = !isPeriod && isPMSDay(date);

      days.push(
        <div
          key={day}
          className={`aspect-square flex items-center justify-center text-sm relative ${
            isPeriod
              ? 'bg-red-100 text-red-900 font-medium'
              : isOvulation
              ? 'bg-blue-100 text-blue-900 font-medium'
              : isPMS
              ? 'bg-orange-50 text-orange-900'
              : ''
          }`}
        >
          {day}
          {isOvulation && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-blue-500" />
            </div>
          )}
        </div>
      );
    }

    return days;
  };

  const previousMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1)
    );
  };

  const nextMonth = () => {
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1)
    );
  };

  const monthName = currentMonth.toLocaleString('default', { month: 'long' });
  const year = currentMonth.getFullYear();

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-auto">
      <div className="max-w-2xl mx-auto p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button onClick={previousMonth} className="p-2 hover:bg-gray-100 rounded">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-bold">
              {monthName} {year}
            </h2>
            <button onClick={nextMonth} className="p-2 hover:bg-gray-100 rounded">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={onAddPeriod}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <Plus className="w-6 h-6" />
            </button>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Calendar */}
        <div className="mb-6">
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div
                key={day}
                className="text-center text-sm font-medium text-gray-600 py-2"
              >
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">{renderCalendar()}</div>
        </div>

        {/* Legend */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <h3 className="font-medium mb-3">Legend:</h3>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-red-100 border border-red-300 rounded" />
              <span>Period</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full border-2 border-blue-500" />
                </div>
              </div>
              <span>Ovulation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-orange-50 border border-orange-200 rounded" />
              <span>PMS</span>
            </div>
          </div>
        </div>

        {/* Cycle History */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="font-medium mb-3">Cycle History</h3>
          <div className="space-y-2">
            {periods.slice(0, 5).map((period) => (
              <div key={period.id} className="text-sm">
                {new Date(period.start).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
                {period.end && (
                  <>
                    {' - '}
                    {new Date(period.end).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </>
                )}
                {period.length && (
                  <span className="text-gray-600"> ({period.length} days)</span>
                )}
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200 text-sm">
            <div>
              <span className="font-medium">Average cycle:</span> {averageCycleLength}{' '}
              days
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
