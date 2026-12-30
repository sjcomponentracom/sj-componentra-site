export default function SJLogo({ className = 'w-6 h-6' }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      <path
        d="M72 22H34C23 22 18 29 18 37C18 46 24 51 35 51H63C71 51 77 56 77 65C77 74 71 80 60 80H26"
        stroke="#FFFFFF"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M50 22V78"
        stroke="#D9A520"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <rect x="74" y="16" width="12" height="12" rx="2" fill="#D9A520" />
    </svg>
  );
}
