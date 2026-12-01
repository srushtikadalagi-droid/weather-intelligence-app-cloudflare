export type TemperatureUnit = 'celsius' | 'fahrenheit';

export type WeatherErrorCode =
  | 'EMPTY_INPUT'
  | 'CITY_NOT_FOUND'
  | 'NETWORK_ERROR'
  | 'INVALID_RESPONSE';

export interface WeatherErrorState {
  code: WeatherErrorCode;
  message: string;
  query?: string;
}

export interface GeocodingLocation {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  country_code?: string;
  admin1?: string;
  timezone?: string;
  population?: number;
}

export interface OpenMeteoCurrentWeather {
  time: string;
  interval?: number;
  temperature: number;
  windspeed: number;
  winddirection?: number;
  is_day: number;
  weathercode: number;
}

export interface OpenMeteoDailyForecast {
  time: string[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_probability_max: Array<number | null>;
  weathercode: number[];
  sunrise?: string[];
  sunset?: string[];
}

export interface OpenMeteoForecastResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  timezone_abbreviation: string;
  current_weather?: OpenMeteoCurrentWeather;
  daily?: OpenMeteoDailyForecast;
}

export interface DailyForecastItem {
  dateIso: string;
  dayName: string;
  shortDate: string;
  maxTempC: number;
  minTempC: number;
  rainProbability: number;
  weatherCode: number;
  summary: string;
  sunrise?: string;
  sunset?: string;
}

export interface WeatherIntelligenceData {
  location: {
    name: string;
    region?: string;
    country: string;
    latitude: number;
    longitude: number;
    timezone: string;
    timezoneAbbreviation: string;
  };
  current: {
    temperatureC: number;
    windSpeedKmh: number;
    weatherCode: number;
    conditionLabel: string;
    isDay: boolean;
    observationTimeIso: string;
    formattedDate: string;
    formattedTime: string;
  };
  daily: DailyForecastItem[];
}

export type RecommendationSeverity = 'nominal' | 'advisory' | 'warning';

export interface WeatherRecommendation {
  id: string;
  category: string;
  title: string;
  description: string;
  severity: RecommendationSeverity;
  metricContext: string;
}
