import Link from 'next/link'

import { getNavigation, getSiteSettings } from '@/lib/payload'

/** 하단 — 사업자 정보는 관리자 화면 '사이트 설정 > 사업자 정보'에서 바꿔요 */
export async function SiteFooter() {
  const [nav, settings] = await Promise.all([getNavigation(), getSiteSettings()])
  const c = settings.company ?? {}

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
        <ul className="footer-links">
          {(nav.footerLinks ?? []).map((link) => (
            <li key={link.id ?? link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
        <div className="footer-info">
          <p>{info.join(' · ')}</p>
          <p>© {new Date().getFullYear()} {c.name || settings.siteName}</p>
        </div>
      </div>
    </footer>
  )
}
