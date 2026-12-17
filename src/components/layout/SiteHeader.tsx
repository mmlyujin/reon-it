import Link from 'next/link'

import type { Media } from '@/payload-types'
import { getNavigation, getSiteSettings } from '@/lib/payload'

import { MobileNav } from './MobileNav'

/** 상단 메뉴 — 메뉴 항목은 관리자 화면 '메뉴 설정'에서 바꿔요 */
export async function SiteHeader() {
  const [nav, settings] = await Promise.all([getNavigation(), getSiteSettings()])
  const logo = typeof settings.logo === 'object' ? (settings.logo as Media | null) : null
  const menu = nav.mainMenu ?? []
  const cta = nav.cta?.label && nav.cta?.href ? nav.cta : null

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="site-logo" aria-label={`${settings.siteName} 홈`}>
          {logo?.url ? (
            // 로고는 관리자 화면에서 바꾸기 때문에 크기가 정해져 있지 않아 일반 img를 써요
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logo.url} alt={logo.alt || settings.siteName} />
          ) : (
            // 관리자 화면에서 로고를 따로 올리지 않았으면 기본 로고를 써요
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/brand/logo-dark-header.webp" alt={settings.siteName} width={418} height={128} />
          )}
        </Link>

        <nav className="gnb" aria-label="주 메뉴">
          <ul>
            {menu.map((item) => (
              <li key={item.id ?? item.href}>
                <Link href={item.href}>{item.label}</Link>
                {item.children && item.children.length > 0 && (
                  <ul className="sub">
                    {item.children.map((child) => (
                      <li key={child.id ?? child.href}>
                        <Link href={child.href}>{child.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {cta && (
          <Link href={cta.href!} className="btn btn-neon header-cta">
            {cta.label}
          </Link>
        )}

        <MobileNav>
          <summary aria-label="메뉴 열기">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <nav className="mobile-nav__panel" aria-label="모바일 메뉴">
            <ul>
              {menu.map((item) => (
                <li key={item.id ?? item.href}>
                  <Link href={item.href}>{item.label}</Link>
                  {item.children && item.children.length > 0 && (
                    <ul className="sub">
                      {item.children.map((child) => (
                        <li key={child.id ?? child.href}>
                          <Link href={child.href}>{child.label}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            {cta && (
              <p>
                <Link href={cta.href!} className="btn btn-neon" style={{ width: '100%' }}>
                  {cta.label}
                </Link>
              </p>
            )}
          </nav>
        </MobileNav>
      </div>
    </header>
  )
}
