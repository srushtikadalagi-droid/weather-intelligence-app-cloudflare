export function Footer() {
  return (
    <footer className="mt-12 border-t border-[#2b2b2b] bg-[#0a0a0a]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-2 px-4 py-6 text-xs text-[#a3a3a3] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="text-white/90 font-medium">
          Weather Intelligence
          <span className="mx-2 text-[#2b2b2b]" aria-hidden="true">
            ·
          </span>
          <span className="font-normal text-[#a3a3a3]">
            Client-side forecast & planning dashboard
          </span>
        </p>

        <p>
          Meteorological &amp; geocoding data provided by{' '}
          <a
            href="https://open-meteo.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline decoration-[#2b2b2b] underline-offset-4 transition-colors hover:text-[#3b82f6] hover:decoration-[#3b82f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3b82f6]"
          >
            Open-Meteo
          </a>
        </p>
      </div>
    </footer>
  );
}
