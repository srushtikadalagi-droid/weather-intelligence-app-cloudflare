import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
} from 'lucide-react';
import { getWeatherCodeMeta } from '../utils/weatherCodes';

interface WeatherIconProps {
  weatherCode: number;
  isDay?: boolean;
  className?: string;
}

export function WeatherIcon({
  weatherCode,
  isDay = true,
  className = 'h-6 w-6',
}: WeatherIconProps) {
  const { icon } = getWeatherCodeMeta(weatherCode);

  switch (icon) {
    case 'sun':
      return isDay ? (
        <Sun className={`${className} text-amber-400`} aria-hidden="true" />
      ) : (
        <Moon className={`${className} text-cyan-300`} aria-hidden="true" />
      );
    case 'moon':
      return (
        <Moon className={`${className} text-cyan-300`} aria-hidden="true" />
      );
    case 'partly-cloudy':
      return isDay ? (
        <CloudSun
          className={`${className} text-amber-300`}
          aria-hidden="true"
        />
      ) : (
        <CloudMoon
          className={`${className} text-cyan-300`}
          aria-hidden="true"
        />
      );
    case 'cloudy':
      return (
        <Cloud className={`${className} text-[#a3a3a3]`} aria-hidden="true" />
      );
    case 'fog':
      return (
        <CloudFog
          className={`${className} text-[#a3a3a3]`}
          aria-hidden="true"
        />
      );
    case 'drizzle':
      return (
        <CloudDrizzle
          className={`${className} text-[#06b6d4]`}
          aria-hidden="true"
        />
      );
    case 'rain':
      return (
        <CloudRain
          className={`${className} text-[#3b82f6]`}
          aria-hidden="true"
        />
      );
    case 'snow':
      return (
        <CloudSnow
          className={`${className} text-sky-200`}
          aria-hidden="true"
        />
      );
    case 'thunderstorm':
      return (
        <CloudLightning
          className={`${className} text-amber-400`}
          aria-hidden="true"
        />
      );
    default:
      return (
        <Cloud className={`${className} text-[#a3a3a3]`} aria-hidden="true" />
      );
  }
}
