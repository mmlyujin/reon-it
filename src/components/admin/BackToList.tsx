'use client'

import { useConfig } from '@payloadcms/ui'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

/**
 * 관리자 상세 화면 맨 위 '‹ 목록으로' 버튼.
 * 주소가 /admin/collections/{목록}/{문서} 일 때만 보여요 (목록 화면·대시보드에서는 숨김).
 */
export function BackToList() {
  const pathname = usePathname()
  const { config } = useConfig()
  const admin = config.routes.admin || '/admin'

  const match = pathname?.match(new RegExp(`^${admin}/collections/([^/]+)/([^/]+)`))
  if (!match) return null

  const slug = match[1]
  const collection = config.collections.find((c) => c.slug === slug)
  const plural = collection?.labels?.plural
  const label = typeof plural === 'string' ? plural : '목록'

  return (
    <div className="reon-back">
      <style>{`
        .reon-back { padding: 12px var(--gutter-h, 24px) 0; }
        .reon-back a {
          display: inline-flex; align-items: center; gap: 6px;
          min-height: 40px; padding: 0 14px 0 10px;
          border: 1px solid var(--theme-elevation-150); border-radius: 8px;
          background: var(--theme-elevation-0); color: var(--theme-text);
          font-size: 15px; font-weight: 600; text-decoration: none;
        }
        .reon-back a:hover { background: var(--theme-elevation-50); }
        .reon-back .chev { font-size: 22px; line-height: 1; margin-top: -2px; }
      `}</style>
      <Link href={`${admin}/collections/${slug}`} aria-label={`${label} 목록으로 돌아가기`}>
        <span className="chev" aria-hidden="true">
          ‹
        </span>
        {label} 목록
      </Link>
    </div>
  )
}
