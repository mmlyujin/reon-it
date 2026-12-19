/*
 * 선 아이콘 — 실제 제품 사진이 들어오기 전까지 자리를 채우고, 이후에도 작은 표시로 써요.
 * 모두 직접 그린 단순한 도형이에요.
 */
type P = { className?: string }
const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  viewBox: '0 0 48 48',
  'aria-hidden': true,
}

export const LaptopIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="10" y="11" width="28" height="19" rx="2" />
    <path d="M5 35h38l-3 4H8z" />
  </svg>
)
export const TabletIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="12" y="6" width="24" height="36" rx="3.5" />
    <path d="M22 37h4" />
  </svg>
)
export const DesktopIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="6" y="9" width="36" height="23" rx="2" />
    <path d="M18 40h12M24 32v8" />
  </svg>
)
export const ChipIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <rect x="13" y="13" width="22" height="22" rx="3" />
    <rect x="19" y="19" width="10" height="10" rx="1.5" />
    <path d="M19 7v6M29 7v6M19 35v6M29 35v6M7 19h6M7 29h6M35 19h6M35 29h6" />
  </svg>
)
export const CarIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M8 30v-6l4-8h18l6 8h4a2 2 0 0 1 2 2v4" />
    <path d="M8 30h34" />
    <circle cx="15" cy="32" r="4" />
    <circle cx="34" cy="32" r="4" />
  </svg>
)
export const BoxIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M24 6 40 14v20L24 42 8 34V14z" />
    <path d="M8 14l16 8 16-8M24 22v20M16 10l16 8" />
  </svg>
)
export const StoreIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M8 18 11 8h26l3 10" />
    <path d="M8 18a5 5 0 0 0 10.7 0 5 5 0 0 0 10.6 0A5 5 0 0 0 40 18" />
    <path d="M10 22v18h28V22M20 40V30h8v10" />
  </svg>
)
export const BoltIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M27 5 11 27h12l-2 16 16-22H25z" />
  </svg>
)
export const ShieldIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M24 5 39 11v11c0 10-6.5 17-15 21C15.5 39 9 32 9 22V11z" />
    <path d="m17 24 5 5 9-10" />
  </svg>
)
export const BuildingIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M8 42h32M12 42V8h16v34M28 18h8v24" />
    <path d="M17 14h6M17 21h6M17 28h6M17 35h6" />
  </svg>
)
export const ChatIcon = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M8 12a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v15a4 4 0 0 1-4 4H20l-8 7v-7a4 4 0 0 1-4-4z" />
    <path d="M17 19h14M17 25h8" />
  </svg>
)
export const ArrowUpRight = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
)
export const ChevronRight = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="m9 6 6 6-6 6" />
  </svg>
)
export const PhoneIcon = ({ className }: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
)
