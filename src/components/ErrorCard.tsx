import { AlertTriangle, RotateCcw, SearchX, WifiOff } from 'lucide-react';
import type { WeatherErrorState } from '../types/weather';

interface ErrorCardProps {
  error: WeatherErrorState;
  onRetry?: () => void;
  onResetDefault: () => void;
}

export function ErrorCard({ error, onRetry, onResetDefault }: ErrorCardProps) {
  const renderIcon = () => {
    switch (error.code) {
      case 'CITY_NOT_FOUND':
        return (
          <SearchX className="h-5 w-5 text-[#f59e0b]" aria-hidden="true" />
        );
      case 'NETWORK_ERROR':
        return (
          <WifiOff className="h-5 w-5 text-[#ef4444]" aria-hidden="true" />
        );
      default:
        return (
          <AlertTriangle
            className="h-5 w-5 text-[#ef4444]"
            aria-hidden="true"
          />
        );
    }
  };

  const getTitle = () => {
    switch (error.code) {
      case 'EMPTY_INPUT':
        return 'City Input Required';
      case 'CITY_NOT_FOUND':
        return 'Location Not Found';
      case 'NETWORK_ERROR':
        return 'Connection Interrupted';
      default:
        return 'Weather Data Unavailable';
    }
  };

  return (
    <section
      role="alert"
      aria-live="assertive"
      className="rounded-xl border border-[#ef4444]/35 bg-[#181818] p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#2b2b2b] bg-[#111111]">
            {renderIcon()}
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">{getTitle()}</h2>
            <p className="mt-1 text-sm text-[#a3a3a3]">{error.message}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {error.code === 'NETWORK_ERROR' && onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#2b2b2b] bg-[#1f1f1f] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[#3b82f6]/50 hover:bg-[#262626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Retry</span>
            </button>
          )}
          <button
            type="button"
            onClick={onResetDefault}
            className="inline-flex min-h-[40px] cursor-pointer items-center whitespace-nowrap shrink-0 rounded-lg border border-[#2b2b2b] bg-[#111111] px-4 py-2 text-xs font-medium text-[#a3a3a3] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6]"
          >
            Load London
          </button>
        </div>
      </div>
    </section>
  );
}
