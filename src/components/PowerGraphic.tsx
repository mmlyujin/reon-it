/** 로고의 전원 버튼 모양 그래픽 (장식용) */
export function PowerGraphic({ className }: { className?: string }) {
  return (
    <div className={`power ${className ?? ''}`} aria-hidden="true">
      <div className="power__glow" />
      <div className="power__ring" />
      <div className="power__bar" />
    </div>
  )
}
