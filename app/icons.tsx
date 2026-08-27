import { HollandType } from "./data";

export function CompassIcon({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--forest)" strokeWidth="1.4">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M15.5 8.5 L10.5 10.5 L8.5 15.5 L13.5 13.5 Z" fill="var(--gold)" stroke="none" />
    </svg>
  );
}

export function CompassWatermark() {
  return (
    <svg className="cc-hero-compass" width="420" height="420" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="46" fill="none" stroke="var(--forest)" strokeWidth="0.6" />
      <circle cx="50" cy="50" r="34" fill="none" stroke="var(--forest)" strokeWidth="0.6" />
      <line x1="50" y1="4" x2="50" y2="96" stroke="var(--forest)" strokeWidth="0.6" />
      <line x1="4" y1="50" x2="96" y2="50" stroke="var(--forest)" strokeWidth="0.6" />
      <path d="M50 18 L58 50 L50 82 L42 50 Z" fill="var(--forest)" />
    </svg>
  );
}

export function ClockIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--forest)" strokeWidth="1.6">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function SlidersIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--forest)" strokeWidth="1.6">
      <line x1="4" y1="7" x2="20" y2="7" />
      <circle cx="9" cy="7" r="2.2" fill="var(--ivory)" />
      <line x1="4" y1="14" x2="20" y2="14" />
      <circle cx="16" cy="14" r="2.2" fill="var(--ivory)" />
      <line x1="4" y1="21" x2="20" y2="21" />
      <circle cx="12" cy="21" r="2.2" fill="var(--ivory)" />
    </svg>
  );
}

export function RouteIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--forest)" strokeWidth="1.6">
      <path d="M4 20 C 8 8, 16 16, 20 4" strokeDasharray="2 2" />
      <circle cx="20" cy="4" r="1.6" fill="var(--gold)" stroke="none" />
    </svg>
  );
}

export function CheckIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--forest)" strokeWidth="2.6">
      <path d="M4 12l5 5L20 6" />
    </svg>
  );
}

const HOLLAND_ICON_PATHS: Record<HollandType, React.ReactNode> = {
  R: (
    <>
      <path d="M14.7 6.3a3 3 0 0 1-4 4L5 16l2 2 5.7-5.7a3 3 0 0 1 4-4l-1.6 1.6-1.4-1.4z" />
    </>
  ),
  I: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M20 20l-5-5" />
    </>
  ),
  A: (
    <>
      <path d="M4 20l1.2-4.2L16 5a2 2 0 0 1 2.8 0l0.2.2a2 2 0 0 1 0 2.8L8.2 18.8 4 20z" />
    </>
  ),
  S: (
    <>
      <circle cx="9" cy="9" r="3.2" />
      <circle cx="16.5" cy="10.5" r="2.4" />
      <path d="M3.5 19c.6-3 2.7-5 5.5-5s4.9 2 5.5 5" />
      <path d="M15 14.5c2.2.2 3.7 1.9 4.2 4.5" />
    </>
  ),
  E: (
    <>
      <path d="M5 21V4" />
      <path d="M5 4l10 3.5L5 11" fill="var(--gold)" stroke="none" />
    </>
  ),
  C: (
    <>
      <rect x="5" y="4" width="14" height="16" rx="1.4" />
      <path d="M8.5 9.5h7M8.5 13h7M8.5 16.5h4.5" />
    </>
  ),
};

export function HollandIcon({ type, size = 26 }: { type: HollandType; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--forest)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {HOLLAND_ICON_PATHS[type]}
    </svg>
  );
}
