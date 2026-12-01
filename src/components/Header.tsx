import { CloudSun } from 'lucide-react';
import type { TemperatureUnit } from '../types/weather';

interface HeaderProps {
  unit: TemperatureUnit;
  onUnitChange: (unit: TemperatureUnit) => void;
}

export function Header({ unit, onUnitChange }: HeaderProps) {
  return (
    <header className="border-b border-[#2b2b2b] bg-[#0a0a0a]/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-start gap-4 sm:items-center">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#2b2b2b] bg-[#181818] shadow-sm">
            <CloudSun className="h-5 w-5 text-[#3b82f6]" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Weather Intelligence
            </h1>
            <p className="mt-1 text-sm text-[#a3a3a3] sm:text-[15px]">
              Professional weather forecasting and planning insights powered by
              Open-Meteo
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <div
            role="group"
            aria-label="Temperature unit"
            className="inline-flex items-center rounded-lg border border-[#2b2b2b] bg-[#111111] p-1"
          >
            <button
              type="button"
              onClick={() => onUnitChange('celsius')}
              aria-pressed={unit === 'celsius'}
              className={`min-h-[36px] min-w-[44px] cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6] ${
                unit === 'celsius'
                  ? 'bg-[#1f1f1f] text-white shadow-sm'
                  : 'text-[#a3a3a3] hover:text-white'
              }`}
            >
              °C
            </button>
            <button
              type="button"
              onClick={() => onUnitChange('fahrenheit')}
              aria-pressed={unit === 'fahrenheit'}
              className={`min-h-[36px] min-w-[44px] cursor-pointer whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6] ${
                unit === 'fahrenheit'
                  ? 'bg-[#1f1f1f] text-white shadow-sm'
                  : 'text-[#a3a3a3] hover:text-white'
              }`}
            >
              °F
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
