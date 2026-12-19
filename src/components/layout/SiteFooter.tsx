import Link from 'next/link'

import { getNavigation, getSiteSettings } from '@/lib/payload'

/** 하단 — 사업자 정보는 관리자 화면 '사이트 설정 > 사업자 정보'에서 바꿔요 */
export async function SiteFooter() {
  const [nav, settings] = await Promise.all([getNavigation(), getSiteSettings()])
  const c = settings.company ?? {}
  const tel = settings.phone?.replace(/[^0-9]/g, '')

  const info = [
    c.name && `상호 ${c.name}`,
    c.ceo && `대표 ${c.ceo}`,
    c.bizNumber && `사업자등록번호 ${c.bizNumber}`,
    c.address && `주소 ${c.address}`,
    c.privacyOfficer && `개인정보보호책임자 ${c.privacyOfficer}`,
  ].filter(Boolean)

  return (
    <footer className="bg-ink-950 pt-14 pb-28 text-base text-white/70 lg:pb-14">
      <div className="container-site">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" aria-label={`${settings.siteName} 홈`} className="inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-dark-header.webp" alt={settings.siteName} width={418} height={128} className="h-9 w-auto" />
            </Link>
            <p className="mt-4 mb-0 max-w-xs text-base text-white/60">
              노트북·태블릿·데스크톱부터 부품까지, 리온IT가 제값에 매입해요.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold tracking-wide text-white">메뉴</h2>
            <ul className="m-0 grid list-none gap-2.5 p-0">
              {(nav.mainMenu ?? []).map((m) => (
                <li key={m.id ?? m.href}>
                  <Link href={m.href} className="text-white/70 no-underline hover:text-white">
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold tracking-wide text-white">상담</h2>
            {tel && (
              <a href={`tel:${tel}`} className="block text-2xl font-bold text-white no-underline">
                {settings.phone}
              </a>
            )}
            {settings.contactHours && <p className="mt-2 mb-0">{settings.contactHours}</p>}
            {settings.kakaoChannelUrl && (
              <a
                href={settings.kakaoChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex rounded-full bg-kakao px-4 py-2 text-sm font-bold text-ink-950 no-underline"
              >
                카카오톡 상담
              </a>
            )}
          </div>

          <div>
            <h2 className="mb-4 text-sm font-bold tracking-wide text-white">사업자 정보</h2>
            <ul className="m-0 grid list-none gap-1.5 p-0 text-sm">
              {info.map((line) => (
                <li key={line as string}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm">
          <ul className="m-0 flex list-none flex-wrap gap-5 p-0">
            {(nav.footerLinks ?? []).map((link) => (
              <li key={link.id ?? link.href}>
                <Link href={link.href} className="font-semibold text-white no-underline hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="m-0 flex items-center gap-4">
            <span>© {new Date().getFullYear()} {c.name || settings.siteName}</span>
            {/* 관리자 전용 — 고객이 회원가입이 필요하다고 오해하지 않도록 하단에 작게 둬요.
                prefetch 끔: 방문자 화면에서 관리자 화면 코드를 미리 내려받지 않게 */}
            <Link href="/admin" prefetch={false} rel="nofollow" className="text-white/40 no-underline hover:text-white/70">
              관리자 로그인
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
