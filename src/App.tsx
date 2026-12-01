import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CitySearch } from './components/CitySearch';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { ErrorCard } from './components/ErrorCard';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { RecommendationsPanel } from './components/RecommendationsPanel';
import { SevenDayForecast } from './components/SevenDayForecast';
import { WeatherMetricsPanel } from './components/WeatherMetricsPanel';
import { WeatherTrendChart } from './components/WeatherTrendChart';
import {
  WeatherServiceError,
  fetchWeatherForCity,
} from './services/openMeteo';
import type {
  TemperatureUnit,
  WeatherErrorState,
  WeatherIntelligenceData,
} from './types/weather';
import { generateWeatherRecommendations } from './utils/recommendations';

const DEFAULT_CITY = 'London';

export default function App() {
  const [query, setQuery] = useState(DEFAULT_CITY);
  const [lastSubmittedQuery, setLastSubmittedQuery] = useState(DEFAULT_CITY);
  const [unit, setUnit] = useState<TemperatureUnit>('celsius');
  const [weatherData, setWeatherData] =
    useState<WeatherIntelligenceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<WeatherErrorState | null>(null);

  const abortControllerRef = useRef<AbortController | null>(null);

  const loadCityWeather = useCallback(async (rawCity: string) => {
    const trimmed = rawCity.trim();

    if (!trimmed) {
      abortControllerRef.current?.abort();
      setIsLoading(false);
      setWeatherData(null);
      setError({
        code: 'EMPTY_INPUT',
        message: 'Please enter a city name.',
      });
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLastSubmittedQuery(trimmed);
    setError(null);
    setIsLoading(true);

    try {
      const data = await fetchWeatherForCity(trimmed, controller.signal);
      if (controller.signal.aborted) return;
      setWeatherData(data);
      setError(null);
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;

      setWeatherData(null);
      if (err instanceof WeatherServiceError) {
        setError({
          code: err.code,
          message: err.message,
          query: trimmed,
        });
      } else {
        setError({
          code: 'NETWORK_ERROR',
          message: 'Unable to reach weather services. Please try again later.',
          query: trimmed,
        });
      }
    } finally {
      if (!controller.signal.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void loadCityWeather(DEFAULT_CITY);
    return () => {
      abortControllerRef.current?.abort();
    };
  }, [loadCityWeather]);

  const recommendations = useMemo(() => {
    if (!weatherData) return [];
    return generateWeatherRecommendations(weatherData, unit);
  }, [weatherData, unit]);

  const handleResetDefault = () => {
    setQuery(DEFAULT_CITY);
    void loadCityWeather(DEFAULT_CITY);
  };

  const handleRetry = () => {
    void loadCityWeather(lastSubmittedQuery || DEFAULT_CITY);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#0a0a0a] text-white">
        <Header unit={unit} onUnitChange={setUnit} />

        <main className="mx-auto w-full max-w-[1280px] flex-1 space-y-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <CitySearch
            query={query}
            activeCity={weatherData?.location.name}
            isLoading={isLoading}
            hasError={error !== null}
            onQueryChange={(val) => {
              setQuery(val);
              if (error?.code === 'EMPTY_INPUT' && val.trim().length > 0) {
                setError(null);
              }
            }}
            onSearch={loadCityWeather}
          />

          {error && (
            <ErrorCard
              error={error}
              onRetry={handleRetry}
              onResetDefault={handleResetDefault}
            />
          )}

          {isLoading && <LoadingSkeleton />}

          {!isLoading && !error && weatherData && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <CurrentWeatherCard data={weatherData} unit={unit} />
                </div>
                <div className="lg:col-span-7">
                  <WeatherMetricsPanel data={weatherData} unit={unit} />
                </div>
              </div>

              <WeatherTrendChart daily={weatherData.daily} unit={unit} />

              <SevenDayForecast daily={weatherData.daily} unit={unit} />

              <RecommendationsPanel
                recommendations={recommendations}
                cityName={weatherData.location.name}
              />
            </div>
          )}
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
