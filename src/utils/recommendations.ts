import type {
  TemperatureUnit,
  WeatherIntelligenceData,
  WeatherRecommendation,
} from '../types/weather';
import { formatTemperature, formatWindSpeed } from './weatherCodes';

export function generateWeatherRecommendations(
  data: WeatherIntelligenceData,
  unit: TemperatureUnit
): WeatherRecommendation[] {
  const recommendations: WeatherRecommendation[] = [];
  const today = data.daily[0];
  const currentTempC = data.current.temperatureC;
  const maxTempC = today?.maxTempC ?? currentTempC;
  const minTempC = today?.minTempC ?? currentTempC;
  const windKmh = data.current.windSpeedKmh;
  const rainToday = today?.rainProbability ?? 0;
  const peakWeekRain = Math.max(
    ...data.daily.map((day) => day.rainProbability),
    0
  );
  const weatherCode = data.current.weatherCode;

  // 1. Heat & Hydration Advisory
  if (currentTempC >= 30 || maxTempC >= 32) {
    recommendations.push({
      id: 'heat-advisory',
      category: 'Thermal Advisory',
      title: 'High Temperature Precaution',
      description:
        'Stay hydrated and avoid prolonged exposure during peak afternoon hours.',
      severity: 'warning',
      metricContext: `Peak ${formatTemperature(maxTempC, unit)}`,
    });
  } else if (currentTempC <= 4 || minTempC <= 2) {
    recommendations.push({
      id: 'cold-advisory',
      category: 'Thermal Advisory',
      title: 'Cold Weather Readiness',
      description:
        'Wear layered cold-weather attire and allow extra buffer for frosty early-morning commutes.',
      severity: 'advisory',
      metricContext: `Low ${formatTemperature(minTempC, unit)}`,
    });
  }

  // 2. Precipitation & Umbrella Guidance
  if (rainToday > 50 || peakWeekRain > 65) {
    const rainDisplay = rainToday > 50 ? rainToday : peakWeekRain;
    recommendations.push({
      id: 'rain-advisory',
      category: 'Precipitation Plan',
      title:
        rainToday > 50
          ? 'High Rain Probability Today'
          : 'Rain Expected Later This Week',
      description: 'Carry an umbrella and plan for potential delays.',
      severity: 'warning',
      metricContext: `${rainDisplay}% chance`,
    });
  } else if (rainToday > 25) {
    recommendations.push({
      id: 'light-rain-note',
      category: 'Precipitation Plan',
      title: 'Possible Passing Showers',
      description:
        'Keep a light waterproof layer handy when scheduling outdoor transit or errands.',
      severity: 'advisory',
      metricContext: `${rainToday}% chance`,
    });
  }

  // 3. Wind & Travel Safety
  if (windKmh >= 25) {
    recommendations.push({
      id: 'wind-advisory',
      category: 'Wind & Transit',
      title: 'Elevated Wind Gusts',
      description:
        'Secure loose outdoor items and use caution while traveling.',
      severity: 'warning',
      metricContext: formatWindSpeed(windKmh),
    });
  }

  // 4. Severe Storm / Fog Visibility
  if (weatherCode >= 95) {
    recommendations.push({
      id: 'storm-alert',
      category: 'Storm Protocol',
      title: 'Thunderstorm Activity',
      description:
        'Move outdoor operations indoors and monitor local transit advisories until storm cells pass.',
      severity: 'warning',
      metricContext: data.current.conditionLabel,
    });
  } else if (weatherCode === 45 || weatherCode === 48) {
    recommendations.push({
      id: 'visibility-alert',
      category: 'Visibility',
      title: 'Reduced Surface Visibility',
      description:
        'Use low-beam headlights and allow additional braking distance on regional routes.',
      severity: 'advisory',
      metricContext: data.current.conditionLabel,
    });
  }

  // 5. Pleasant / Favorable Window
  const isPleasant =
    currentTempC >= 14 &&
    currentTempC <= 27 &&
    rainToday <= 30 &&
    windKmh < 25 &&
    weatherCode < 51;

  if (isPleasant) {
    recommendations.push({
      id: 'pleasant-window',
      category: 'Outdoor Outlook',
      title: 'Optimal Ambient Conditions',
      description: 'Excellent conditions for outdoor activities.',
      severity: 'nominal',
      metricContext: `${formatTemperature(currentTempC, unit)} · Clear`,
    });
  }

  // 6. Weekly Planning Summary (ensures rich multi-card planning value)
  const tempSpreadC = maxTempC - minTempC;
  if (tempSpreadC >= 10) {
    recommendations.push({
      id: 'diurnal-swing',
      category: 'Diurnal Shift',
      title: 'Wide Daily Temperature Swing',
      description: `Temperatures shift by ${Math.round(unit === 'fahrenheit' ? (tempSpreadC * 9) / 5 : tempSpreadC)}° between morning lows and afternoon highs; dress in adaptable layers.`,
      severity: 'advisory',
      metricContext: `${formatTemperature(minTempC, unit, false)} – ${formatTemperature(maxTempC, unit)}`,
    });
  } else if (recommendations.length < 2) {
    const dryDays = data.daily.filter((d) => d.rainProbability <= 25).length;
    recommendations.push({
      id: 'week-stability',
      category: '7-Day Planning',
      title: 'Stable Multi-Day Window',
      description: `${dryDays} of the next 7 days show low precipitation risk, supporting reliable outdoor scheduling.`,
      severity: 'nominal',
      metricContext: `${dryDays}/7 dry days`,
    });
  }

  return recommendations.slice(0, 4);
}
