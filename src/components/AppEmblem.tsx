import { HubApp } from '../types';

interface AppEmblemProps {
  emblemKey: HubApp['emblemKey'];
  category: HubApp['category'];
}

export function AppEmblem({ emblemKey, category }: AppEmblemProps) {
  if (emblemKey === 'ai') {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="aiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="52" height="52" rx="14" fill="rgba(14,165,233,0.12)" stroke="rgba(56,189,248,0.35)" strokeWidth="1.5" />
        <path d="M32 15L46 32L32 49L18 32L32 15Z" fill="url(#aiGrad)" fillOpacity="0.22" stroke="#38BDF8" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="32" cy="32" r="5.5" fill="#7DD3FC" />
        <path d="M32 15V26.5M32 37.5V49M18 32H26.5M37.5 32H46" stroke="#BAE6FD" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (emblemKey === 'pay') {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="payGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
        <rect x="6" y="6" width="52" height="52" rx="14" fill="rgba(245,158,11,0.12)" stroke="rgba(251,191,36,0.38)" strokeWidth="1.5" />
        <rect x="16" y="21" width="32" height="22" rx="4" fill="url(#payGrad)" fillOpacity="0.2" stroke="#FBBF24" strokeWidth="1.8" />
        <path d="M16 28H48" stroke="#FCD34D" strokeWidth="1.6" />
        <circle cx="39" cy="36" r="2.8" fill="#FBBF24" />
        <rect x="21" y="34" width="10" height="3.5" rx="1.5" fill="#FDE68A" fillOpacity="0.7" />
      </svg>
    );
  }

  if (emblemKey === 'arena') {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
        <rect x="6" y="6" width="52" height="52" rx="14" fill="rgba(249,115,22,0.12)" stroke="rgba(251,146,60,0.38)" strokeWidth="1.5" />
        <circle cx="32" cy="32" r="13" fill="none" stroke="#FB923C" strokeWidth="1.8" />
        <circle cx="32" cy="32" r="4" fill="#FDBA74" />
        <path d="M32 14V23M32 41V50M14 32H23M41 32H50" stroke="#FB923C" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (emblemKey === 'cube') {
    return (
      <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
        <rect x="6" y="6" width="52" height="52" rx="14" fill="rgba(56,189,248,0.12)" stroke="rgba(125,211,252,0.36)" strokeWidth="1.5" />
        <path d="M32 16L46 24V40L32 48L18 40V24L32 16Z" fill="rgba(14,165,233,0.16)" stroke="#38BDF8" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M32 16V48M18 24L32 32L46 24" stroke="#FBBF24" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }

  // Custom / newly added app emblem based on category
  const accent =
    category === 'FinTech'
      ? '#FBBF24'
      : category === '3D Game'
        ? '#FB923C'
        : '#38BDF8';

  return (
    <svg viewBox="0 0 64 64" className="w-12 h-12 shrink-0" aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="14" fill="rgba(255,255,255,0.05)" stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" />
      <rect x="20" y="20" width="24" height="24" rx="6" transform="rotate(45 32 32)" fill="none" stroke={accent} strokeWidth="1.8" />
      <circle cx="32" cy="32" r="4" fill={accent} />
    </svg>
  );
}
