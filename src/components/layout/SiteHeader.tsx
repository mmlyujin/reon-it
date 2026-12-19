import Link from 'next/link'

import type { Media } from '@/payload-types'
import { getNavigation, getSiteSettings } from '@/lib/payload'

import { PhoneIcon } from '../ui/Icons'
import { HeaderNav, type MenuItem } from './HeaderNav'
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
  const tel = settings.phone?.replace(/[^0-9]/g, '')

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/75 backdrop-blur-xl">
      <div className="container-site flex h-18 items-center justify-between gap-4 md:h-20">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${settings.siteName} 홈`}>
          {/* 로고는 관리자 화면에서 바꾸기 때문에 크기가 정해져 있지 않아 일반 img를 써요 */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logo?.url || '/brand/logo-header.webp'}
            alt={logo?.alt || settings.siteName}
            width={522}
            height={160}
            className="h-9 w-auto md:h-10"
          />
        </Link>

        <HeaderNav items={items} />

        <div className="flex items-center gap-2">
          {tel && (
            <a
              href={`tel:${tel}`}
              className="hidden items-center gap-1.5 px-2 text-base font-bold text-ink-950 no-underline xl:flex"
            >
              <PhoneIcon className="size-4" />
              {settings.phone}
            </a>
          )}
          {cta && (
            <Link href={cta.href} className="btn btn-primary hidden sm:inline-flex">
              {cta.label}
            </Link>
          )}
          <MobileNav items={items} cta={cta} phone={settings.phone} />
        </div>
      </div>
    </header>
  )
}
