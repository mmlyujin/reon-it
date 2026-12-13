'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

/** 모바일 메뉴 — 다른 페이지로 이동하면 자동으로 닫혀요 */
export function MobileNav({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    if (ref.current) ref.current.open = false
  }, [pathname])

  return (
    <details
      ref={ref}
      className="mobile-nav"
      onClick={(e) => {
        // 같은 페이지 안 이동(#매입 절차 등)도 메뉴를 닫아요
        if ((e.target as HTMLElement).closest('a') && ref.current) ref.current.open = false
      }}
    >
      {children}
    </details>
  )
}
