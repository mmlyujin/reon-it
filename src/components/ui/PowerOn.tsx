import { cn } from './cn'

/**
 * 첫 화면 전원 버튼 애니메이션
 * 1) 남색 링이 그려지고 → 2) 세로 막대가 내려오고 → 3) 깜빡이며 초록 불이 들어와요.
 * 움직임 줄이기 설정을 켠 사용자에게는 마지막(불 켜진) 모습만 보여줘요.
 * 원 둘레 계산: 반지름 80, 위쪽 ±32° 비움.
 */
export function PowerOn({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={cn('power-on overflow-visible', className)} aria-hidden="true">
      <path
        className="power-on__ring"
        d="M142.4 32.2 A80 80 0 1 1 57.6 32.2"
        pathLength={1}
        fill="none"
        strokeWidth={17}
        strokeLinecap="round"
      />
      <path className="power-on__bar" d="M100 14 V92" pathLength={1} fill="none" strokeWidth={17} strokeLinecap="round" />
    </svg>
  )
}
