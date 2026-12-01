import type {
  DailyForecastItem,
  GeocodingLocation,
  OpenMeteoForecastResponse,
  WeatherErrorState,
  WeatherIntelligenceData,
} from '../types/weather';
import {
  formatIsoDateParts,
  formatObservationDateTime,
  getWeatherCodeMeta,
} from '../utils/weatherCodes';

const GEOCODING_ENDPOINT = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_ENDPOINT = 'https://api.open-meteo.com/v1/forecast';

// GeoNames (used by Open-Meteo) indexes certain cities strictly under their official names.
// Without mapping common aliases, queries like "Bangalore" match a small neighborhood in Pakistan ("Bangalore Town").
const CITY_ALIASES: Record<string, string> = {
  bangalore: 'Bengaluru',
  bombay: 'Mumbai',
  madras: 'Chennai',
  calcutta: 'Kolkata',
  poona: 'Pune',
  cochin: 'Kochi',
  trivandrum: 'Thiruvananthapuram',
  peking: 'Beijing',
  saigon: 'Ho Chi Minh City',
};

export class WeatherServiceError extends Error {
  public readonly code: WeatherErrorState['code'];

  constructor(code: WeatherErrorState['code'], message: string) {
    super(message);
    this.name = 'WeatherServiceError';
    this.code = code;
  }
}

export async function fetchWeatherForCity(
  rawQuery: string,
  signal?: AbortSignal
): Promise<WeatherIntelligenceData> {
  const trimmedQuery = rawQuery.trim();

  if (!trimmedQuery) {
    throw new WeatherServiceError('EMPTY_INPUT', 'Please enter a city name.');
  }

  const cityQuery = CITY_ALIASES[trimmedQuery.toLowerCase()] ?? trimmedQuery;

  let geoResponse: Response;
  try {
    const geoUrl = new URL(GEOCODING_ENDPOINT);
    geoUrl.searchParams.set('name', cityQuery);
    geoUrl.searchParams.set('count', '10');
    geoUrl.searchParams.set('language', 'en');
    geoUrl.searchParams.set('format', 'json');

    geoResponse = await fetch(geoUrl.toString(), { signal });
  } catch (err) {
    if ((err as Error).name === 'AbortError') {
      throw err;
    }
    throw new WeatherServiceError(
      'NETWORK_ERROR',
      'Unable to reach weather services. Please try again later.'
    );
  }

  if (!geoResponse.ok) {
    throw new WeatherServiceError(
      'NETWORK_ERROR',
      'Unable to reach weather services. Please try again later.'
    );
  }

  let geoPayload: { results?: GeocodingLocation[] };
  try {
    geoPayload = (await geoResponse.json()) as {
      results?: GeocodingLocation[];
    };
  } catch {
    throw new WeatherServiceError(
      'INVALID_RESPONSE',
      'Unable to reach weather services. Please try again later.'
    );
  }

  if (!geoPayload.results || geoPayload.results.length === 0) {
    throw new WeatherServiceError(
      'CITY_NOT_FOUND',
      'City not found. Please verify spelling and try again.'
    );
  }

  const location = [...geoPayload.results].sort(
    (a, b) => (b.population ?? 0) - (a.population ?? 0)
  )[0];

  let forecastResponse: Response;
  try {
    const forecastUrl = new URL(FORECAST_ENDPOINT);
    forecastUrl.searchParams.set('latitude', String(location.latitude));
    forecastUrl.searchParams.set('longitude', String(location.longitude));
    forecastUrl.searchParams.set('current_weather', 'true');
    forecastUrl.searchParams.set(
      'daily',
      'temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode,sunrise,sunset'
    );
    forecastUrl.searchParams.set('timezone', 'auto');
    forecastUrl.searchParams.set('forecast_days', '7');

    forecastResponse = await fetch(forecastUrl.toString(), { signal });
  } catch (err) {
    if ((err as Error).name === 'AbortError') {
      throw err;
    }
    throw new WeatherServiceError(
      'NETWORK_ERROR',
      'Unable to reach weather services. Please try again later.'
    );
  }

  if (!forecastResponse.ok) {
    throw new WeatherServiceError(
      'NETWORK_ERROR',
      'Unable to reach weather services. Please try again later.'
    );
  }

  let forecastPayload: OpenMeteoForecastResponse;
  try {
    forecastPayload =
      (await forecastResponse.json()) as OpenMeteoForecastResponse;
  } catch {
    throw new WeatherServiceError(
      'INVALID_RESPONSE',
      'Unable to reach weather services. Please try again later.'
    );
  }

  const current = forecastPayload.current_weather;
  const daily = forecastPayload.daily;

  if (
    !current ||
    !daily ||
    !Array.isArray(daily.time) ||
    daily.time.length === 0
  ) {
    throw new WeatherServiceError(
      'INVALID_RESPONSE',
      'Weather service returned incomplete forecast data. Please try again.'
    );
  }

  const currentMeta = getWeatherCodeMeta(current.weathercode);
  const { formattedDate, formattedTime } = formatObservationDateTime(
    current.time
  );

  const normalizedDaily: DailyForecastItem[] = daily.time
    .slice(0, 7)
    .map((dateIso, index) => {
      const { dayName, shortDate } = formatIsoDateParts(dateIso, index);
      const code = daily.weathercode[index] ?? current.weathercode;
      const codeMeta = getWeatherCodeMeta(code);
      const rainRaw = daily.precipitation_probability_max?.[index];

      return {
        dateIso,
        dayName,
        shortDate,
        maxTempC: daily.temperature_2m_max[index] ?? current.temperature,
        minTempC: daily.temperature_2m_min[index] ?? current.temperature,
        rainProbability: typeof rainRaw === 'number' ? rainRaw : 0,
        weatherCode: code,
        summary: codeMeta.summary,
        sunrise: daily.sunrise?.[index],
        sunset: daily.sunset?.[index],
      };
    });

  return {
    location: {
      name: location.name,
      region: location.admin1,
      country: location.country,
      latitude: location.latitude,
      longitude: location.longitude,
      timezone: forecastPayload.timezone || location.timezone || 'UTC',
      timezoneAbbreviation: forecastPayload.timezone_abbreviation || 'Local',
    },
    current: {
      temperatureC: current.temperature,
      windSpeedKmh: current.windspeed,
      weatherCode: current.weathercode,
      conditionLabel: currentMeta.label,
      isDay: current.is_day === 1,
      observationTimeIso: current.time,
      formattedDate,
      formattedTime,
    },
    daily: normalizedDaily,
  };
}
