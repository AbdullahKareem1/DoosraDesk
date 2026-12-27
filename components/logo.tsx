export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#e0c36a" />
        <circle cx="16" cy="16" r="9" fill="#062018" />
        <path d="M10.5 9.5c4.5 3.5 6.5 9 5.500 15M14.200 7.600c4.800 3.700 7.300 9.400 6.800 15.400" fill="none" stroke="#e0c36a" strokeWidth="1.4" strokeDasharray="1.6 1.6" />
      </svg>
      <span className="font-display text-2xl font-extrabold uppercase tracking-wide">
        Doosra<span className="text-[#e0c36a]">Desk</span>
      </span>
    </span>
  );
}
