import {
  ArrowDownRight,
  ArrowUpRight,
  CloudRain,
  Moon,
  Sun,
  Thermometer,
  Wind,
} from 'lucide-react';
import type { TemperatureUnit, WeatherIntelligenceData } from '../types/weather';
import {
  formatClockFromIso,
  formatTemperature,
  formatWindSpeed,
} from '../utils/weatherCodes';

interface WeatherMetricsPanelProps {
  data: WeatherIntelligenceData;
  unit: TemperatureUnit;
}

export function WeatherMetricsPanel({ data, unit }: WeatherMetricsPanelProps) {
  const today = data.daily[0];
  const sunrise = formatClockFromIso(today?.sunrise);
  const sunset = formatClockFromIso(today?.sunset);
  const daylightDetail =
    sunrise && sunset ? `${sunrise} – ${sunset}` : data.location.timezoneAbbreviation;

  const metrics = [
    {
      id: 'temperature',
      label: 'Temperature',
      value: formatTemperature(data.current.temperatureC, unit),
      subtext: data.current.conditionLabel,
      icon: Thermometer,
      iconColor: 'text-[#3b82f6]',
    },
    {
      id: 'wind-speed',
      label: 'Wind Speed',
      value: formatWindSpeed(data.current.windSpeedKmh),
      subtext:
        data.current.windSpeedKmh >= 25
          ? 'Elevated surface breeze'
          : 'Steady surface wind',
      icon: Wind,
      iconColor: 'text-[#06b6d4]',
    },
    {
      id: 'forecast-high',
      label: 'Forecast High',
      value: today ? formatTemperature(today.maxTempC, unit) : '—',
      subtext: 'Today peak outlook',
      icon: ArrowUpRight,
      iconColor: 'text-[#f59e0b]',
    },
    {
      id: 'forecast-low',
      label: 'Forecast Low',
      value: today ? formatTemperature(today.minTempC, unit) : '—',
      subtext: 'Today overnight low',
      icon: ArrowDownRight,
      iconColor: 'text-[#06b6d4]',
    },
    {
      id: 'rain-probability',
      label: 'Rain Probability',
      value: today ? `${today.rainProbability}%` : '0%',
      subtext:
        today && today.rainProbability > 50
          ? 'High precipitation likelihood'
          : '24-hour peak chance',
      icon: CloudRain,
      iconColor: 'text-[#3b82f6]',
    },
    {
      id: 'daylight-status',
      label: 'Daylight Status',
      value: data.current.isDay ? 'Daylight' : 'Nighttime',
      subtext: daylightDetail,
      icon: data.current.isDay ? Sun : Moon,
      iconColor: data.current.isDay ? 'text-amber-400' : 'text-cyan-300',
    },
  ];

  return (
    <section aria-label="Weather metrics" className="h-full">
      <div className="grid h-full grid-cols-2 gap-4 sm:grid-cols-3">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.id}
              className="flex flex-col justify-between rounded-xl border border-[#2b2b2b] bg-[#111111] p-5 transition-colors duration-150 hover:border-[#3b82f6]/40 hover:bg-[#151515]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#a3a3a3]">
                  {metric.label}
                </span>
                <Icon
                  className={`h-4 w-4 shrink-0 ${metric.iconColor}`}
                  aria-hidden="true"
                />
              </div>

              <div className="mt-5">
                <div className="font-mono-tabular text-2xl font-semibold tracking-tight text-white sm:text-[26px]">
                  {metric.value}
                </div>
                <p className="mt-1 truncate text-xs text-[#a3a3a3]">
                  {metric.subtext}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
