import { Droplets } from 'lucide-react';
import { motion } from 'motion/react';
import type { DailyForecastItem, TemperatureUnit } from '../types/weather';
import { formatTemperature } from '../utils/weatherCodes';
import { WeatherIcon } from './WeatherIcon';

interface SevenDayForecastProps {
  daily: DailyForecastItem[];
  unit: TemperatureUnit;
}

export function SevenDayForecast({ daily, unit }: SevenDayForecastProps) {
  return (
    <section aria-label="7-day weather forecast">
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-white sm:text-lg">
            7-Day Forecast
          </h2>
          <p className="mt-0.5 text-xs text-[#a3a3a3]">
            Daily temperature range, precipitation probability, and condition summary
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7">
        {daily.map((day, index) => (
          <motion.article
            key={day.dateIso}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.28,
              delay: index * 0.04,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`flex flex-col justify-between rounded-xl border p-4 transition-colors duration-150 ${
              index === 0
                ? 'border-[#3b82f6]/45 bg-[#151820]'
                : 'border-[#2b2b2b] bg-[#111111] hover:border-[#3b82f6]/35 hover:bg-[#161616]'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-white">
                  {day.dayName}
                </h3>
                <p className="text-xs text-[#a3a3a3]">{day.shortDate}</p>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#2b2b2b] bg-[#181818]">
                <WeatherIcon
                  weatherCode={day.weatherCode}
                  isDay={true}
                  className="h-5 w-5"
                />
              </div>
            </div>

            <div className="my-4 flex items-baseline justify-between gap-2">
              <span className="font-mono-tabular text-xl font-semibold text-white">
                {formatTemperature(day.maxTempC, unit)}
              </span>
              <span className="font-mono-tabular text-sm text-[#a3a3a3]">
                {formatTemperature(day.minTempC, unit)}
              </span>
            </div>

            <div className="space-y-2 border-t border-[#2b2b2b] pt-3">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#a3a3a3]">
                  <Droplets
                    className="h-3.5 w-3.5 text-[#06b6d4]"
                    aria-hidden="true"
                  />
                  <span>Rain</span>
                </span>
                <span className="font-mono-tabular font-medium text-white">
                  {day.rainProbability}%
                </span>
              </div>
              <p className="line-clamp-2 text-xs leading-relaxed text-[#a3a3a3]">
                {day.summary}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
