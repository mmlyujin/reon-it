import type { Metadata, Viewport } from 'next'
import React from 'react'

import { QuickMenu } from '@/components/layout/QuickMenu'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { RevealObserver } from '@/components/RevealObserver'
import { absoluteBaseURL } from '@/lib/origins'
import { getSiteSettings } from '@/lib/payload'

import './styles.css'

// 관리자 화면에서 저장하면 즉시 갱신하고, 혹시 놓쳐도 10분마다 새로 그려요
export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings()
  const base = absoluteBaseURL()
  return {
    metadataBase: new URL(base),
    title: { default: s.defaultTitle || s.siteName, template: `%s | ${s.siteName}` },
    description: s.defaultDescription || undefined,
    // 오픈 전(SITE_NOINDEX=1)에는 검색엔진이 수집하지 않게 해요
    robots: process.env.SITE_NOINDEX === '1' ? { index: false, follow: false } : undefined,
    verification: s.naverSiteVerification ? { other: { 'naver-site-verification': s.naverSiteVerification } } : undefined,
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#eaf2ff',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">
          본문 바로가기
        </a>
        <SiteHeader />
        <main id="main" className="pt-20 md:pt-24">{children}</main>
        <SiteFooter />
        <QuickMenu />
        <RevealObserver />
      </body>
    </html>
  )
}
