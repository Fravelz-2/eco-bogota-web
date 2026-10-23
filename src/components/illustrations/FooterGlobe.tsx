import { cn } from '@/lib/cn';

export function FooterGlobe({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('h-40 w-40', className)}
      aria-hidden
    >
      <circle cx="100" cy="100" r="90" className="fill-primary-muted" />
      <circle
        cx="100"
        cy="100"
        r="90"
        className="stroke-primary"
        strokeWidth="2"
        opacity="0.4"
      />
      <ellipse
        cx="100"
        cy="100"
        rx="90"
        ry="35"
        className="stroke-primary"
        strokeWidth="1.5"
        opacity="0.3"
      />
      <ellipse
        cx="100"
        cy="100"
        rx="35"
        ry="90"
        className="stroke-primary"
        strokeWidth="1.5"
        opacity="0.3"
      />
      <path
        d="M10 100 Q55 60 100 100 Q145 140 190 100"
        className="stroke-primary"
        strokeWidth="1.5"
        opacity="0.35"
        fill="none"
      />
      <path
        d="M10 100 Q55 140 100 100 Q145 60 190 100"
        className="stroke-primary"
        strokeWidth="1.5"
        opacity="0.35"
        fill="none"
      />
      <circle cx="100" cy="100" r="6" className="fill-primary" />
    </svg>
  );
}
