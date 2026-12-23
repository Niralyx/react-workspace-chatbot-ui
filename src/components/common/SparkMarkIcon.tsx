export function SparkMarkIcon({
  className = "h-4 w-4 shrink-0",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <circle cx="8" cy="3.5" r="2" fill="#f43f5e" />
      <circle cx="11.9" cy="5.8" r="2" fill="#f59e0b" />
      <circle cx="11.9" cy="10.2" r="2" fill="#10b981" />
      <circle cx="8" cy="12.5" r="2" fill="#3b82f6" />
      <circle cx="4.1" cy="10.2" r="2" fill="#8b5cf6" />
      <circle cx="4.1" cy="5.8" r="2" fill="#ec4899" />
    </svg>
  );
}

export function HeroBurstMark({
  className = "h-8 w-8",
}: {
  className?: string;
}) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <line x1="16" y1="3" x2="16" y2="11" stroke="#f59e0b" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="25.2" y1="6.8" x2="19.5" y2="12.5" stroke="#10b981" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="29" y1="16" x2="21" y2="16" stroke="#3b82f6" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="25.2" y1="25.2" x2="19.5" y2="19.5" stroke="#8b5cf6" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="16" y1="29" x2="16" y2="21" stroke="#ec4899" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="6.8" y1="25.2" x2="12.5" y2="19.5" stroke="#f43f5e" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="3" y1="16" x2="11" y2="16" stroke="#fb923c" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="6.8" y1="6.8" x2="12.5" y2="12.5" stroke="#a855f7" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
