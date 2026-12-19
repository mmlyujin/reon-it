import Link from 'next/link'

import type { Media } from '@/payload-types'
import { getNavigation, getSiteSettings } from '@/lib/payload'

import { HeaderNav, type MenuItem } from './HeaderNav'
import { HeaderShell } from './HeaderShell'
import { MobileNav } from './MobileNav'

/** 상단 — 메뉴 항목은 관리자 화면 '메뉴 설정'에서 바꿔요 */
export async function SiteHeader() {
  const [nav, settings] = await Promise.all([getNavigation(), getSiteSettings()])
  const logo = typeof settings.logo === 'object' ? (settings.logo as Media | null) : null
  const items: MenuItem[] = (nav.mainMenu ?? []).map((m) => ({
    label: m.label,
    href: m.href,
    children: (m.children ?? []).map((c) => ({ label: c.label, href: c.href })),
  }))
  const cta = nav.cta?.label && nav.cta?.href ? { label: nav.cta.label, href: nav.cta.href } : null

  return (
    <HeaderShell>
      {/* 왼쪽 로고 · 가운데 메뉴 · 오른쪽 버튼 — 양옆 칸 너비를 같게 해서 메뉴가 화면 정중앙에 와요 */}
      <div className="container-site grid h-20 grid-cols-[1fr_auto] items-center gap-4 md:h-24 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex shrink-0 items-center justify-self-start" aria-label={`${settings.siteName} 홈`}>
          {/* 로고는 관리자 화면에서 바꾸기 때문에 크기가 정해져 있지 않아 일반 img를 써요 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logo?.url || '/brand/logo-header.webp'}
            alt={logo?.alt || settings.siteName}
            width={522}
            height={160}
            className="h-9 w-auto group-data-[tone=dark]/header:hidden md:h-10"
          />
          {/* 어두운 첫 화면 위에서 쓰는 밝은 글자 로고 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/logo-dark-header.webp"
            alt=""
            aria-hidden="true"
            width={418}
            height={128}
            className="hidden h-9 w-auto group-data-[tone=dark]/header:block md:h-10"
          />
        </Link>

        <HeaderNav items={items} />

        <div className="flex items-center justify-end gap-2">
          {/* 카카오톡 채널 주소를 '사이트 설정'에 넣으면 자동으로 '카톡 상담' 버튼으로 바뀌어요 */}
          {settings.kakaoChannelUrl ? (
            <a href={settings.kakaoChannelUrl} target="_blank" rel="noopener noreferrer" className="btn btn-kakao hidden sm:inline-flex">
              카톡 상담
            </a>
          ) : (
            cta && (
              <Link href={cta.href} className="btn btn-primary hidden sm:inline-flex">
                {cta.label}
              </Link>
            )
          )}
          <MobileNav items={items} cta={cta} phone={settings.phone} />
        </div>
      </div>
    </HeaderShell>
  )
}
