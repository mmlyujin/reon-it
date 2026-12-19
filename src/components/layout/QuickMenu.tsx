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
    // 휴대폰: 화면 아래 고정 막대 / 넓은 PC(1536px~): 오른쪽 아래에 작게 / 그 사이: 숨김(상단 버튼이 대신해요)
    <nav
      aria-label="빠른 상담"
      className="fixed inset-x-0 bottom-0 z-40 grid auto-cols-fr grid-flow-col gap-2 border-t border-line bg-white/95 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur lg:hidden 2xl:right-6 2xl:bottom-6 2xl:left-auto 2xl:grid 2xl:w-32 2xl:grid-flow-row 2xl:rounded-2xl 2xl:border 2xl:p-2 2xl:shadow-float [&_.btn]:min-h-12 [&_.btn]:px-2"
    >
      {buttons}
    </nav>
  )
}
