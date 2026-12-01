import type { TemperatureUnit } from '../types/weather';

export type WeatherIconType =
  | 'sun'
  | 'moon'
  | 'partly-cloudy'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'thunderstorm';

export interface WeatherCodeMeta {
  label: string;
  summary: string;
  icon: WeatherIconType;
}

const WEATHER_CODE_MAP: Record<number, WeatherCodeMeta> = {
  0: {
    label: 'Clear Sky',
    summary: 'Clear skies and crisp visibility',
    icon: 'sun',
  },
  1: {
    label: 'Mainly Clear',
    summary: 'Mostly clear with minimal cloud cover',
    icon: 'partly-cloudy',
  },
  2: {
    label: 'Partly Cloudy',
    summary: 'Scattered clouds with bright intervals',
    icon: 'partly-cloudy',
  },
  3: {
    label: 'Overcast',
    summary: 'Continuous high or mid-level cloud cover',
    icon: 'cloudy',
  },
  45: {
    label: 'Fog',
    summary: 'Reduced surface visibility due to fog',
    icon: 'fog',
  },
  48: {
    label: 'Depositing Rime Fog',
    summary: 'Freezing fog with low surface visibility',
    icon: 'fog',
  },
  51: {
    label: 'Light Drizzle',
    summary: 'Intermittent light drizzle expected',
    icon: 'drizzle',
  },
  53: {
    label: 'Moderate Drizzle',
    summary: 'Steady light-to-moderate drizzle',
    icon: 'drizzle',
  },
  55: {
    label: 'Dense Drizzle',
    summary: 'Persistent dense drizzle',
    icon: 'drizzle',
  },
  56: {
    label: 'Freezing Drizzle',
    summary: 'Light freezing drizzle on cool surfaces',
    icon: 'drizzle',
  },
  57: {
    label: 'Dense Freezing Drizzle',
    summary: 'Persistent freezing drizzle with slick surfaces',
    icon: 'drizzle',
  },
  61: {
    label: 'Slight Rain',
    summary: 'Light rain showers passing through',
    icon: 'rain',
  },
  63: {
    label: 'Moderate Rain',
    summary: 'Steady moderate rainfall expected',
    icon: 'rain',
  },
  65: {
    label: 'Heavy Rain',
    summary: 'Heavy rainfall with reduced visibility',
    icon: 'rain',
  },
  66: {
    label: 'Freezing Rain',
    summary: 'Light freezing rain creating icy surfaces',
    icon: 'rain',
  },
  67: {
    label: 'Heavy Freezing Rain',
    summary: 'Heavy freezing rain and hazardous travel',
    icon: 'rain',
  },
  71: {
    label: 'Slight Snowfall',
    summary: 'Light snowfall with minor accumulation',
    icon: 'snow',
  },
  73: {
    label: 'Moderate Snowfall',
    summary: 'Steady moderate snow accumulation',
    icon: 'snow',
  },
  75: {
    label: 'Heavy Snowfall',
    summary: 'Heavy snow with potential travel disruption',
    icon: 'snow',
  },
  77: {
    label: 'Snow Grains',
    summary: 'Fine snow grains falling intermittently',
    icon: 'snow',
  },
  80: {
    label: 'Slight Rain Showers',
    summary: 'Brief passing rain showers',
    icon: 'rain',
  },
  81: {
    label: 'Moderate Rain Showers',
    summary: 'Periodic moderate rain showers',
    icon: 'rain',
  },
  82: {
    label: 'Violent Rain Showers',
    summary: 'Intense downpours and gusty bursts',
    icon: 'rain',
  },
  85: {
    label: 'Slight Snow Showers',
    summary: 'Scattered light snow showers',
    icon: 'snow',
  },
  86: {
    label: 'Heavy Snow Showers',
    summary: 'Heavy snow bursts with low visibility',
    icon: 'snow',
  },
  95: {
    label: 'Thunderstorm',
    summary: 'Electrical storm activity with heavy rain',
    icon: 'thunderstorm',
  },
  96: {
    label: 'Thunderstorm with Hail',
    summary: 'Thunderstorms accompanied by light hail',
    icon: 'thunderstorm',
  },
  99: {
    label: 'Severe Thunderstorm',
    summary: 'Severe storm cells with heavy hail risk',
    icon: 'thunderstorm',
  },
};

export function getWeatherCodeMeta(code: number): WeatherCodeMeta {
  return (
    WEATHER_CODE_MAP[code] ?? {
      label: 'Variable Conditions',
      summary: 'Changing atmospheric conditions',
      icon: 'cloudy',
    }
  );
}

export function convertTemperature(
  tempC: number,
  unit: TemperatureUnit
): number {
  if (unit === 'fahrenheit') {
    return (tempC * 9) / 5 + 32;
  }
  return tempC;
}

export function formatTemperature(
  tempC: number,
  unit: TemperatureUnit,
  includeUnit = true
): string {
  const value = Math.round(convertTemperature(tempC, unit));
  if (!includeUnit) {
    return `${value}°`;
  }
  return `${value}°${unit === 'celsius' ? 'C' : 'F'}`;
}

export function formatWindSpeed(speedKmh: number): string {
  return `${Math.round(speedKmh)} km/h`;
}

export function formatIsoDateParts(dateIso: string, index: number): {
  dayName: string;
  shortDate: string;
} {
  const parts = dateIso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return { dayName: index === 0 ? 'Today' : dateIso, shortDate: dateIso };
  }

  const [year, month, day] = parts;
  const dateObj = new Date(Date.UTC(year, month - 1, day));

  const weekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    timeZone: 'UTC',
  }).format(dateObj);

  const shortDate = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(dateObj);

  return {
    dayName: index === 0 ? 'Today' : weekday,
    shortDate,
  };
}

export function formatObservationDateTime(observationIso: string): {
  formattedDate: string;
  formattedTime: string;
} {
  const [datePart, timePart] = observationIso.split('T');
  if (!datePart || !timePart) {
    return {
      formattedDate: observationIso,
      formattedTime: '',
    };
  }

  const parts = datePart.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return {
      formattedDate: datePart,
      formattedTime: timePart.slice(0, 5),
    };
  }

  const [year, month, day] = parts;
  const dateObj = new Date(Date.UTC(year, month - 1, day));

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(dateObj);

  const [hourStr, minStr] = timePart.split(':');
  const hour24 = Number(hourStr);
  const minute = Number(minStr);

  if (Number.isNaN(hour24) || Number.isNaN(minute)) {
    return { formattedDate, formattedTime: timePart.slice(0, 5) };
  }

  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const paddedMin = String(minute).padStart(2, '0');

  return {
    formattedDate,
    formattedTime: `${hour12}:${paddedMin} ${period}`,
  };
}

export function formatClockFromIso(iso?: string): string | null {
  if (!iso || !iso.includes('T')) return null;
  const timePart = iso.split('T')[1];
  const [hourStr, minStr] = timePart.split(':');
  const hour24 = Number(hourStr);
  const minute = Number(minStr);
  if (Number.isNaN(hour24) || Number.isNaN(minute)) return null;
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${String(minute).padStart(2, '0')} ${period}`;
}
