import Link from 'next/link'

import { getSiteSettings } from '@/lib/payload'

/** 화면에 항상 떠 있는 상담 버튼 — 관리자 화면 '사이트 설정 > 퀵메뉴'에서 골라요 */
export async function QuickMenu() {
  const settings = await getSiteSettings()
  const items = settings.quickMenu ?? []
  const tel = settings.phone?.replace(/[^0-9]/g, '')

  const buttons = items
    .map((key) => {
      switch (key) {
        case 'kakao':
          return settings.kakaoChannelUrl ? (
            <a key={key} href={settings.kakaoChannelUrl} className="btn btn-kakao" target="_blank" rel="noopener noreferrer">
              카톡 상담
            </a>
          ) : null
        case 'phone':
          return tel ? (
            <a key={key} href={`tel:${tel}`} className="btn btn-outline">
              전화 상담
            </a>
          ) : null
        case 'inquiry':
          return (
            <Link key={key} href="/inquiry" className="btn btn-primary">
              견적 신청
            </Link>
          )
        case 'price':
          return (
            <Link key={key} href="/prices" className="btn btn-outline">
              매입 시세
            </Link>
          )
        default:
          return null
      }
    })
    .filter(Boolean)

  if (buttons.length === 0) return null

  return (
    <nav className="quick-menu" aria-label="빠른 상담">
      {buttons}
    </nav>
  )
}
