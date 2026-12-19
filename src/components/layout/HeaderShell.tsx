'use client'

import { useEffect, useState } from 'react'

/**
 * 상단 영역 바탕
 * - 맨 위: 투명 (첫 화면 그라디언트가 그대로 보이게)
 * - 마우스를 올리면: 흰 바탕
 * - 조금이라도 내리면(24px~): 흰 반투명 바탕 + 흐림 + 아래 선이 자동으로 생겨요
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      data-scrolled={scrolled}
      className="fixed inset-x-0 top-0 z-40 border-b border-transparent bg-transparent transition-[background-color,border-color,box-shadow] duration-300 hover:border-line/70 hover:bg-white/85 hover:backdrop-blur-xl data-[scrolled=true]:border-line/70 data-[scrolled=true]:bg-white/80 data-[scrolled=true]:shadow-[0_8px_24px_-16px_rgb(11_22_40/18%)] data-[scrolled=true]:backdrop-blur-xl"
    >
      {children}
    </header>
  )
}
