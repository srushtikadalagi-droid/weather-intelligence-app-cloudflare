import { Calendar, Clock, MapPin, Wind } from 'lucide-react';
import type { TemperatureUnit, WeatherIntelligenceData } from '../types/weather';
import { formatTemperature, formatWindSpeed } from '../utils/weatherCodes';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherCardProps {
  data: WeatherIntelligenceData;
  unit: TemperatureUnit;
}

export function CurrentWeatherCard({ data, unit }: CurrentWeatherCardProps) {
  const { location, current } = data;

  return (
    <article
      aria-label={`Current weather in ${location.name}, ${location.country}`}
      className="relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#2b2b2b] bg-[#111111] p-6 sm:p-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-radial from-[#3b82f6]/12 via-[#06b6d4]/5 to-transparent blur-2xl"
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs font-medium text-[#a3a3a3]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#3b82f6]" aria-hidden="true" />
            <span className="truncate">
              {location.region
                ? `${location.region}, ${location.country}`
                : location.country}
            </span>
          </div>
          <h2 className="mt-1.5 truncate text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {location.name}
          </h2>
          <p className="mt-1 text-sm text-[#a3a3a3]">
            {location.country}
            <span className="mx-2 text-[#2b2b2b]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono-tabular text-xs">
              {location.latitude.toFixed(2)}°, {location.longitude.toFixed(2)}°
            </span>
          </p>
        </div>

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#2b2b2b] bg-[#181818]">
          <WeatherIcon
            weatherCode={current.weatherCode}
            isDay={current.isDay}
            className="h-8 w-8"
          />
        </div>
      </div>

      <div className="relative my-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono-tabular text-6xl leading-none font-semibold tracking-tight text-white sm:text-7xl">
            {formatTemperature(current.temperatureC, unit)}
          </div>
          <p className="mt-3 text-base font-medium text-white">
            {current.conditionLabel}
          </p>
        </div>
      </div>

      <div className="relative grid grid-cols-1 gap-3 border-t border-[#2b2b2b] pt-5 sm:grid-cols-3 sm:gap-4">
        <div className="flex items-center gap-2.5">
          <Wind className="h-4 w-4 shrink-0 text-[#06b6d4]" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-xs text-[#a3a3a3]">Wind Speed</p>
            <p className="font-mono-tabular text-sm font-medium text-white">
              {formatWindSpeed(current.windSpeedKmh)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Calendar className="h-4 w-4 shrink-0 text-[#a3a3a3]" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-xs text-[#a3a3a3]">Date</p>
            <p className="truncate text-sm font-medium text-white">
              {current.formattedDate}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Clock className="h-4 w-4 shrink-0 text-[#a3a3a3]" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-xs text-[#a3a3a3]">Local Time</p>
            <p className="font-mono-tabular text-sm font-medium text-white">
              {current.formattedTime}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
