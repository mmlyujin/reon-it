import { cn } from './cn'

/**
 * 첫 화면 그래픽 — 로고의 전원 버튼 모양(위쪽이 열린 링 + 세로 막대).
 * 그라디언트·빛 번짐 없이 단색으로만 그려요.
 */
export function GlassBackdrop({ className, ring = true }: { className?: string; ring?: boolean }) {
  if (!ring) return null
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      <div className="absolute top-1/2 right-[2%] hidden size-[26rem] -translate-y-1/2 lg:block xl:size-[30rem]">
        <div className="absolute inset-0 rounded-full border-[2.4rem] border-ink-950 [clip-path:polygon(0_0,38%_0,50%_42%,62%_0,100%_0,100%_100%,0_100%)]" />
        <div className="absolute top-[-6%] left-1/2 h-[46%] w-[2.4rem] -translate-x-1/2 rounded-full bg-go" />
      </div>
    </div>
  )
}
