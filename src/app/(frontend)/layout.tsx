import type { Metadata, Viewport } from 'next'
import React from 'react'

import { QuickMenu } from '@/components/layout/QuickMenu'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { getSiteSettings } from '@/lib/payload'

import './styles.css'

// 관리자 화면에서 저장하면 즉시 갱신하고, 혹시 놓쳐도 10분마다 새로 그려요
export const revalidate = 600

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings()
  const base = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  return {
    metadataBase: new URL(base),
    title: { default: s.defaultTitle || s.siteName, template: `%s | ${s.siteName}` },
    description: s.defaultDescription || undefined,
    verification: s.naverSiteVerification ? { other: { 'naver-site-verification': s.naverSiteVerification } } : undefined,
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#17693c',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <a href="#main" className="skip-link">
          본문 바로가기
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <QuickMenu />
      </body>
    </html>
  )
}
