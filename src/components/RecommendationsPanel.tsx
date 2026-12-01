import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import type { WeatherRecommendation } from '../types/weather';

interface RecommendationsPanelProps {
  recommendations: WeatherRecommendation[];
  cityName: string;
}

export function RecommendationsPanel({
  recommendations,
  cityName,
}: RecommendationsPanelProps) {
  const getSeverityVisuals = (
    severity: WeatherRecommendation['severity']
  ) => {
    switch (severity) {
      case 'warning':
        return {
          icon: AlertCircle,
          iconClass: 'text-[#f59e0b]',
          label: 'Action Required',
          labelClass: 'text-[#f59e0b]',
          borderClass: 'border-[#f59e0b]/30',
        };
      case 'advisory':
        return {
          icon: Info,
          iconClass: 'text-[#06b6d4]',
          label: 'Advisory',
          labelClass: 'text-[#06b6d4]',
          borderClass: 'border-[#2b2b2b]',
        };
      case 'nominal':
      default:
        return {
          icon: CheckCircle2,
          iconClass: 'text-[#22c55e]',
          label: 'Favorable',
          labelClass: 'text-[#22c55e]',
          borderClass: 'border-[#2b2b2b]',
        };
    }
  };

  return (
    <section aria-label="Weather planning recommendations">
      <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-white sm:text-lg">
            Planning Recommendations
          </h2>
          <p className="mt-0.5 text-xs text-[#a3a3a3]">
            Operational and outdoor guidance derived from current conditions and
            7-day trends in {cityName}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {recommendations.map((rec) => {
          const visuals = getSeverityVisuals(rec.severity);
          const Icon = visuals.icon;

          return (
            <article
              key={rec.id}
              className={`flex flex-col justify-between rounded-xl border ${visuals.borderClass} bg-[#111111] p-5 transition-colors duration-150 hover:bg-[#161616]`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${visuals.iconClass}`}
                      aria-hidden="true"
                    />
                    <span className={visuals.labelClass}>{visuals.label}</span>
                    <span className="text-[#2b2b2b]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#a3a3a3]">{rec.category}</span>
                  </div>

                  <span className="font-mono-tabular text-xs font-medium text-[#a3a3a3]">
                    {rec.metricContext}
                  </span>
                </div>

                <h3 className="mt-3 text-sm font-semibold text-white">
                  {rec.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#a3a3a3]">
                  {rec.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
