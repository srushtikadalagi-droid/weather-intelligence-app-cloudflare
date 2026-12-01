import { Search, X } from 'lucide-react';
import type { FormEvent } from 'react';

const EXAMPLE_CITIES = ['London', 'New York', 'Bangalore', 'Tokyo', 'Sydney'];

interface CitySearchProps {
  query: string;
  activeCity?: string;
  isLoading: boolean;
  hasError: boolean;
  onQueryChange: (value: string) => void;
  onSearch: (city: string) => void;
}

export function CitySearch({
  query,
  activeCity,
  isLoading,
  hasError,
  onQueryChange,
  onSearch,
}: CitySearchProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(query);
  };

  return (
    <section
      aria-label="City search"
      className="rounded-xl border border-[#2b2b2b] bg-[#111111] p-4 sm:p-5"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <label htmlFor="city-search-input" className="sr-only">
            Search for a city
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#a3a3a3]"
            aria-hidden="true"
          />
          <input
            id="city-search-input"
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search for a city..."
            autoComplete="off"
            aria-invalid={hasError}
            className="h-11 w-full rounded-lg border border-[#2b2b2b] bg-[#181818] pr-10 pl-10 text-sm text-white placeholder-[#a3a3a3] transition-colors duration-150 focus:border-[#3b82f6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3b82f6]/40"
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear city search input"
              className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#a3a3a3] transition-colors hover:bg-[#2b2b2b]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-[#3b82f6]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#3b82f6] px-5 text-sm font-medium text-white transition-all duration-150 hover:bg-[#2563eb] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6]"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          <span>{isLoading ? 'Searching...' : 'Search'}</span>
        </button>
      </form>

      <div className="mt-3.5 flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-[#a3a3a3]">
          Quick locations:
        </span>
        {EXAMPLE_CITIES.map((city) => {
          const activeLower = activeCity?.toLowerCase();
          const isSelected =
            activeLower === city.toLowerCase() ||
            (city === 'Bangalore' && activeLower === 'bengaluru');
          return (
            <button
              key={city}
              type="button"
              disabled={isLoading}
              onClick={() => {
                onQueryChange(city);
                onSearch(city);
              }}
              className={`min-h-[32px] cursor-pointer whitespace-nowrap shrink-0 rounded-md border px-3 py-1 text-xs font-medium transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6] ${
                isSelected
                  ? 'border-[#3b82f6]/60 bg-[#3b82f6]/15 text-white'
                  : 'border-[#2b2b2b] bg-[#181818] text-[#a3a3a3] hover:border-[#3b82f6]/40 hover:text-white'
              }`}
            >
              {city}
            </button>
          );
        })}
      </div>
    </section>
  );
}
