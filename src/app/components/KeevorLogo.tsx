interface KeevorLogoProps {
  size?: number;
  className?: string;
}

export function KeevorLogo({ size = 40, className = "" }: KeevorLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="shieldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5dd5c7" />
          <stop offset="50%" stopColor="#2563a8" />
          <stop offset="100%" stopColor="#1a3a6b" />
        </linearGradient>
        <linearGradient id="innerGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3cbfb0" />
          <stop offset="100%" stopColor="#1e5799" />
        </linearGradient>
      </defs>
      {/* Outer shield */}
      <path
        d="M24 1L2 10v16c0 12.7 9.4 24.6 22 27.9C36.6 50.6 46 38.7 46 26V10L24 1z"
        fill="url(#shieldGrad)"
      />
      {/* Inner shield */}
      <path
        d="M24 7L8 14.5v11.8c0 8.9 6.6 17.2 15.4 19.5.2.1.4.1.6.1.2 0 .4 0 .6-.1C33.4 43.5 40 35.2 40 26.3V14.5L24 7z"
        fill="url(#innerGrad)"
        opacity="0.9"
      />
      {/* Keyhole circle */}
      <circle cx="24" cy="22" r="5" fill="white" opacity="0.9" />
      {/* Keyhole slot */}
      <path
        d="M21.5 24.5h5l-1.2 6h-2.6l-1.2-6z"
        fill="white"
        opacity="0.9"
      />
      {/* Circuit lines left */}
      <line x1="8" y1="18" x2="14" y2="18" stroke="#5dd5c7" strokeWidth="1.2" opacity="0.7" />
      <line x1="8" y1="22" x2="14" y2="22" stroke="#5dd5c7" strokeWidth="1.2" opacity="0.7" />
      <line x1="8" y1="26" x2="14" y2="26" stroke="#5dd5c7" strokeWidth="1.2" opacity="0.7" />
      <circle cx="8" cy="18" r="1.2" fill="#5dd5c7" opacity="0.7" />
      <circle cx="8" cy="22" r="1.2" fill="#5dd5c7" opacity="0.7" />
      <circle cx="8" cy="26" r="1.2" fill="#5dd5c7" opacity="0.7" />
    </svg>
  );
}
