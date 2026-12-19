import { cn } from './cn'

/**
 * 첫 화면 장식 — 하늘빛 그라디언트 위에 유리처럼 반투명한 원과 로고의 전원 모양 링.
 * 그림 파일 없이 CSS로만 그려서 가볍고, 실제 사진이 오면 옆에 함께 둘 수 있어요.
 */
export function GlassBackdrop({ className, ring = true }: { className?: string; ring?: boolean }) {
  return (
    <div aria-hidden="true" className={cn('pointer-events-none absolute inset-0 overflow-hidden', className)}>
      {/* 빛 번짐 */}
      <div className="absolute -top-40 -right-32 size-[42rem] rounded-full bg-[radial-gradient(closest-side,#bcd7ff,transparent)] opacity-90" />
      <div className="absolute -bottom-48 -left-40 size-[36rem] rounded-full bg-[radial-gradient(closest-side,#dcecff,transparent)]" />
      {/* 유리 원 */}
      <div className="glass-orb absolute right-[4%] bottom-[14%] hidden size-40 md:block animate-[float-slow_9s_ease-in-out_infinite] rounded-full border border-white/70 bg-white/30 shadow-[inset_0_1px_0_rgb(255_255_255/80%),0_30px_60px_-30px_rgb(31_79_209/35%)] backdrop-blur-md md:size-56 lg:right-[28%] lg:bottom-[8%] lg:size-40" />
      <div className="glass-orb absolute top-[10%] right-[3%] hidden size-20 animate-[float-slow_7s_ease-in-out_infinite_1s] rounded-full border border-white/70 bg-white/40 backdrop-blur-md md:block" />
      {ring && (
        /* 로고의 전원 버튼 모양: 위쪽이 열린 링 + 세로 막대 */
        <div className="absolute top-1/2 right-[-6rem] hidden size-[30rem] -translate-y-1/2 lg:right-[2%] lg:block xl:size-[34rem]">
          <div className="absolute inset-0 rounded-full [background:conic-gradient(from_20deg,#37f16a,#2f6bff_45%,#7fb2ff_75%,#37f16a)] [mask:radial-gradient(farthest-side,transparent_calc(100%-2.6rem),#000_calc(100%-2.5rem))] [clip-path:polygon(0_0,38%_0,50%_42%,62%_0,100%_0,100%_100%,0_100%)] opacity-90" />
          <div className="absolute top-[-6%] left-1/2 h-[46%] w-10 -translate-x-1/2 rounded-full bg-go shadow-[0_0_40px_rgb(55_241_106/55%)]" />
        </div>
      )}
    </div>
  )
}
