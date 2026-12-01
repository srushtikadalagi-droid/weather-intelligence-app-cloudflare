import { useId, useState } from 'react';
import type { DailyForecastItem, TemperatureUnit } from '../types/weather';
import {
  convertTemperature,
  formatTemperature,
  getWeatherCodeMeta,
} from '../utils/weatherCodes';

interface WeatherTrendChartProps {
  daily: DailyForecastItem[];
  unit: TemperatureUnit;
}

export function WeatherTrendChart({ daily, unit }: WeatherTrendChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const maxGradientId = useId();
  const minGradientId = useId();

  if (daily.length === 0) return null;

  const width = 760;
  const height = 260;
  const padLeft = 48;
  const padRight = 28;
  const padTop = 24;
  const padBottom = 38;
  const plotWidth = width - padLeft - padRight;
  const plotHeight = height - padTop - padBottom;

  const convertedPoints = daily.map((day) => ({
    ...day,
    maxVal: convertTemperature(day.maxTempC, unit),
    minVal: convertTemperature(day.minTempC, unit),
  }));

  const allValues = convertedPoints.flatMap((p) => [p.maxVal, p.minVal]);
  const rawMin = Math.min(...allValues);
  const rawMax = Math.max(...allValues);
  const padding = Math.max(2, Math.ceil((rawMax - rawMin) * 0.2));
  const yMin = Math.floor(rawMin - padding);
  const yMax = Math.ceil(rawMax + padding);
  const ySpan = Math.max(1, yMax - yMin);

  const getX = (index: number) => {
    if (convertedPoints.length === 1) return padLeft + plotWidth / 2;
    return padLeft + (index / (convertedPoints.length - 1)) * plotWidth;
  };

  const getY = (val: number) => {
    return padTop + ((yMax - val) / ySpan) * plotHeight;
  };

  const maxCoords = convertedPoints.map((p, idx) => ({
    x: getX(idx),
    y: getY(p.maxVal),
  }));

  const minCoords = convertedPoints.map((p, idx) => ({
    x: getX(idx),
    y: getY(p.minVal),
  }));

  const buildPolyline = (coords: Array<{ x: number; y: number }>) =>
    coords.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(' ');

  const buildAreaPath = (coords: Array<{ x: number; y: number }>) => {
    if (coords.length === 0) return '';
    const line = buildPolyline(coords);
    const baseY = (padTop + plotHeight).toFixed(1);
    return `${line} L ${coords[coords.length - 1].x.toFixed(1)} ${baseY} L ${coords[0].x.toFixed(1)} ${baseY} Z`;
  };

  const tickCount = 4;
  const yTicks = Array.from({ length: tickCount + 1 }, (_, i) => {
    const ratio = i / tickCount;
    const value = Math.round(yMax - ratio * ySpan);
    return {
      value,
      y: padTop + ratio * plotHeight,
    };
  });

  const activePoint =
    activeIndex !== null && convertedPoints[activeIndex]
      ? convertedPoints[activeIndex]
      : null;

  const activeCondition = activePoint
    ? getWeatherCodeMeta(activePoint.weatherCode).label
    : '';

  return (
    <section
      aria-label="7-day temperature trend chart"
      className="rounded-xl border border-[#2b2b2b] bg-[#111111] p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-white sm:text-lg">
            7-Day Temperature Trend
          </h2>
          <p className="mt-0.5 text-xs text-[#a3a3a3]">
            Daily maximum and minimum temperature trajectory across the forecast window
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs">
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-xs bg-[#3b82f6]"
              aria-hidden="true"
            />
            <span className="font-medium text-white">Max Temp</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-xs bg-[#06b6d4]"
              aria-hidden="true"
            />
            <span className="font-medium text-[#a3a3a3]">Min Temp</span>
          </div>
        </div>
      </div>

      <div className="relative mt-5">
        {/* Interactive Tooltip */}
        {activePoint && activeIndex !== null && (
          <div
            role="status"
            aria-live="polite"
            style={{
              left: `${Math.min(
                Math.max((getX(activeIndex) / width) * 100, 14),
                86
              )}%`,
            }}
            className="pointer-events-none absolute top-2 z-10 w-48 -translate-x-1/2 rounded-lg border border-[#2b2b2b] bg-[#181818]/95 p-3 shadow-xl backdrop-blur-md transition-all duration-100"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[#2b2b2b] pb-1.5">
              <span className="text-xs font-semibold text-white">
                {activePoint.dayName} · {activePoint.shortDate}
              </span>
              <span className="font-mono-tabular text-[11px] text-[#a3a3a3]">
                {activePoint.rainProbability}% rain
              </span>
            </div>
            <div className="mt-2 space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#a3a3a3]">High</span>
                <span className="font-mono-tabular font-semibold text-[#3b82f6]">
                  {formatTemperature(activePoint.maxTempC, unit)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#a3a3a3]">Low</span>
                <span className="font-mono-tabular font-semibold text-[#06b6d4]">
                  {formatTemperature(activePoint.minTempC, unit)}
                </span>
              </div>
              <p className="pt-1 text-[11px] text-[#a3a3a3]">
                {activeCondition}
              </p>
            </div>
          </div>
        )}

        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full overflow-visible select-none"
          role="img"
          aria-label="Line chart displaying 7-day maximum and minimum temperatures"
          onMouseLeave={() => setActiveIndex(null)}
        >
          <defs>
            <linearGradient id={maxGradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id={minGradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines & Y-Axis Labels */}
          {yTicks.map((tick, idx) => (
            <g key={idx}>
              <line
                x1={padLeft}
                y1={tick.y}
                x2={width - padRight}
                y2={tick.y}
                stroke="#2b2b2b"
                strokeDasharray="3 4"
                strokeWidth="1"
              />
              <text
                x={padLeft - 10}
                y={tick.y + 4}
                textAnchor="end"
                fill="#a3a3a3"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                {tick.value}°
              </text>
            </g>
          ))}

          {/* Active Day Vertical Guide */}
          {activeIndex !== null && (
            <line
              x1={getX(activeIndex)}
              y1={padTop}
              x2={getX(activeIndex)}
              y2={padTop + plotHeight}
              stroke="#3b82f6"
              strokeOpacity="0.45"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          )}

          {/* Area Fills */}
          <path d={buildAreaPath(maxCoords)} fill={`url(#${maxGradientId})`} />
          <path d={buildAreaPath(minCoords)} fill={`url(#${minGradientId})`} />

          {/* Trend Lines */}
          <path
            d={buildPolyline(maxCoords)}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={buildPolyline(minCoords)}
            fill="none"
            stroke="#06b6d4"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data Points & X-Axis Labels */}
          {convertedPoints.map((point, index) => {
            const x = getX(index);
            const yMaxPt = maxCoords[index].y;
            const yMinPt = minCoords[index].y;
            const isHovered = activeIndex === index;

            return (
              <g key={point.dateIso}>
                <circle
                  cx={x}
                  cy={yMaxPt}
                  r={isHovered ? 5.5 : 3.5}
                  fill="#0a0a0a"
                  stroke="#3b82f6"
                  strokeWidth={isHovered ? 2.5 : 2}
                />
                <circle
                  cx={x}
                  cy={yMinPt}
                  r={isHovered ? 5 : 3.25}
                  fill="#0a0a0a"
                  stroke="#06b6d4"
                  strokeWidth={isHovered ? 2.5 : 2}
                />

                <text
                  x={x}
                  y={height - 10}
                  textAnchor="middle"
                  fill={isHovered ? '#ffffff' : '#a3a3a3'}
                  fontSize="11.5"
                  fontWeight={isHovered ? '600' : '500'}
                >
                  {point.dayName}
                </text>

                {/* Invisible Interactive Hit Column */}
                <rect
                  x={x - plotWidth / (convertedPoints.length * 2)}
                  y={padTop}
                  width={plotWidth / convertedPoints.length}
                  height={plotHeight + padBottom}
                  fill="transparent"
                  className="cursor-pointer"
                  tabIndex={0}
                  role="button"
                  aria-label={`${point.dayName}, ${point.shortDate}: High ${formatTemperature(point.maxTempC, unit)}, Low ${formatTemperature(point.minTempC, unit)}, Rain ${point.rainProbability}%`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onBlur={() => setActiveIndex(null)}
                  onClick={() =>
                    setActiveIndex((prev) => (prev === index ? null : index))
                  }
                />
              </g>
            );
          })}
        </svg>
      </div>
    </section>
  );
}
