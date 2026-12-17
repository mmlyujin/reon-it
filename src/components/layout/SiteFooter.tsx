import Link from 'next/link'

import type { Media } from '@/payload-types'
import { getNavigation, getSiteSettings } from '@/lib/payload'

/** 하단 — 사업자 정보는 관리자 화면 '사이트 설정 > 사업자 정보'에서 바꿔요 */
export async function SiteFooter() {
  const [nav, settings] = await Promise.all([getNavigation(), getSiteSettings()])
  const c = settings.company ?? {}
  const logo = typeof settings.logo === 'object' ? (settings.logo as Media | null) : null

  const info = [
    c.name && `상호 ${c.name}`,
    c.ceo && `대표 ${c.ceo}`,
    c.bizNumber && `사업자등록번호 ${c.bizNumber}`,
    c.address && `주소 ${c.address}`,
    settings.phone && `전화 ${settings.phone}`,
    c.privacyOfficer && `개인정보보호책임자 ${c.privacyOfficer}`,
  ].filter(Boolean)

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <Link href="/" className="footer-logo" aria-label={`${settings.siteName} 홈`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo?.url || '/brand/logo-dark-header.webp'} alt={settings.siteName} width={418} height={128} />
          </Link>
          <ul className="footer-links">
            {(nav.footerLinks ?? []).map((link) => (
              <li key={link.id ?? link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-info">
          <p>{info.join(' · ')}</p>
          <p className="footer-bottom">
            <span>© {new Date().getFullYear()} {c.name || settings.siteName}</span>
            {/* 관리자 전용 — 고객이 회원가입이 필요하다고 오해하지 않도록 하단에 작게 둬요 */}
            {/* prefetch 끔: 방문자 화면에서 관리자 화면 코드를 미리 내려받지 않게 */}
            <Link href="/admin" prefetch={false} className="footer-admin" rel="nofollow">
              관리자 로그인
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
