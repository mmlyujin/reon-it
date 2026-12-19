'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

/**
 * 상단 영역 바탕
 * - 맨 위: 투명 (첫 화면이 그대로 보이게)
 *   · 첫 화면이 어두운 페이지(data-header-tone="dark")에서는 글자·로고를 밝게 바꿔요
 * - 조금이라도 내리면(24px~): 흰 반투명 바탕 + 흐림 + 아래 선
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false)
  const [darkHero, setDarkHero] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 페이지가 바뀔 때마다 첫 화면이 어두운지 확인해요
  useEffect(() => {
    const id = requestAnimationFrame(() => setDarkHero(!!document.querySelector('[data-header-tone="dark"]')))
    return () => cancelAnimationFrame(id)
  }, [pathname])

  return (
    <header
      data-scrolled={scrolled}
      data-tone={darkHero && !scrolled ? 'dark' : 'light'}
      className="group/header fixed inset-x-0 top-0 z-40 border-b border-transparent bg-transparent transition-[background-color,border-color,box-shadow] duration-300 data-[scrolled=true]:border-line/70 data-[scrolled=true]:bg-white/80 data-[scrolled=true]:shadow-[0_8px_24px_-16px_rgb(11_22_40/18%)] data-[scrolled=true]:backdrop-blur-xl"
    >
      {children}
    </header>
  )
}
