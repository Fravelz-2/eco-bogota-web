import { cn } from '@/lib/cn';

export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('h-auto w-full max-w-lg', className)}
      aria-hidden
    >
      <rect width="480" height="360" rx="24" className="fill-surface-muted" />
      {/* Skyline */}
      <rect
        x="40"
        y="180"
        width="30"
        height="80"
        rx="4"
        className="fill-border"
        opacity="0.6"
      />
      <rect
        x="80"
        y="160"
        width="40"
        height="100"
        rx="4"
        className="fill-border"
        opacity="0.5"
      />
      <rect
        x="360"
        y="170"
        width="35"
        height="90"
        rx="4"
        className="fill-border"
        opacity="0.6"
      />
      <rect
        x="405"
        y="150"
        width="45"
        height="110"
        rx="4"
        className="fill-border"
        opacity="0.5"
      />
      {/* Ground / park */}
      <ellipse cx="240" cy="290" rx="200" ry="40" className="fill-primary-muted" />
      <rect
        x="60"
        y="250"
        width="360"
        height="60"
        rx="8"
        className="fill-primary"
        opacity="0.15"
      />
      {/* Trees */}
      <circle cx="100" cy="230" r="28" className="fill-primary" opacity="0.5" />
      <rect
        x="94"
        y="230"
        width="12"
        height="30"
        className="fill-primary"
        opacity="0.4"
      />
      <circle cx="380" cy="225" r="32" className="fill-primary" opacity="0.45" />
      <rect
        x="374"
        y="225"
        width="12"
        height="35"
        className="fill-primary"
        opacity="0.4"
      />
      {/* Recycling bins */}
      <rect
        x="170"
        y="240"
        width="24"
        height="32"
        rx="4"
        className="fill-primary"
        opacity="0.7"
      />
      <rect
        x="210"
        y="245"
        width="20"
        height="27"
        rx="3"
        className="fill-accent"
        opacity="0.6"
      />
      <rect
        x="250"
        y="240"
        width="24"
        height="32"
        rx="4"
        className="fill-primary"
        opacity="0.5"
      />
      {/* Map pin */}
      <path
        d="M240 80 C210 80 190 105 190 130 C190 165 240 210 240 210 C240 210 290 165 290 130 C290 105 270 80 240 80Z"
        className="fill-primary"
      />
      <circle cx="240" cy="128" r="18" className="fill-primary-foreground" />
      {/* People silhouettes */}
      <circle cx="195" cy="218" r="8" className="fill-foreground" opacity="0.3" />
      <rect
        x="190"
        y="226"
        width="10"
        height="22"
        rx="3"
        className="fill-foreground"
        opacity="0.25"
      />
      <circle cx="290" cy="220" r="8" className="fill-foreground" opacity="0.3" />
      <rect
        x="285"
        y="228"
        width="10"
        height="20"
        rx="3"
        className="fill-foreground"
        opacity="0.25"
      />
    </svg>
  );
}
