export default function SJLogo({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="SJ Componentra Logo"
    >
      {/* Top outer curve ending in 2-pin electrical plug */}
      <path
        d="M16 98C16 44 54 14 102 14C138 14 162 28 172 58"
        stroke="#FFFFFF"
        strokeWidth="18"
        strokeLinecap="butt"
      />
      {/* Horizontal middle bar connecting left S-curve to J stem */}
      <path
        d="M12 96H188"
        stroke="#FFFFFF"
        strokeWidth="17"
        strokeLinecap="butt"
      />
      {/* Vertical J stem going down from inside top curve */}
      <path
        d="M108 38V116C108 134 96 146 78 146C62 146 50 137 46 124"
        stroke="#FFFFFF"
        strokeWidth="18"
        strokeLinecap="butt"
      />
      {/* Bottom outer U-curve rising up on the right side */}
      <path
        d="M18 136C28 168 60 186 98 186C144 186 178 156 178 108V96"
        stroke="#FFFFFF"
        strokeWidth="18"
        strokeLinecap="butt"
      />
      {/* Plug body (angled at top-right) */}
      <g transform="translate(160, 56) rotate(12)">
        <rect x="0" y="0" width="28" height="22" rx="6" fill="#FFFFFF" />
        <rect x="-3" y="4" width="34" height="5" rx="2" fill="#FFFFFF" />
        {/* Two plug pins */}
        <rect x="5" y="21" width="5" height="9" rx="1.5" fill="#D9A520" />
        <rect x="18" y="21" width="5" height="9" rx="1.5" fill="#D9A520" />
      </g>
    </svg>
  );
}
