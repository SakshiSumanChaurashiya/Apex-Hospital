
export default function LocationButton() {
  return (
    <a
      href="https://www.google.com/maps/search/?api=1&query=G87Q%2BQ75%2C+Shamsul+Road%2C+Khadda+Colony%2C+Jaitpur%2C+New+Delhi%2C+Delhi+110044"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Find Apex Hospital location on Google Maps"
      className="fixed bottom-24 right-6 z-50 flex items-center gap-3 rounded-full bg-[#124B7A] px-5 py-3 text-white shadow-xl transition-all duration-300 hover:scale-105 hover:bg-[#0D3A60]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>

      <span className="text-sm font-semibold">
        Our Location
      </span>
    </a>
  );
}
