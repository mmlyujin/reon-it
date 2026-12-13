'use client'

import { Button } from '@payloadcms/ui'

/**
 * 관리자 화면 오른쪽 위 '사이트 보기' 버튼.
 * 새 탭으로 열어서 관리자 화면에서 작업하던 내용을 잃지 않아요.
 */
export function ViewSiteButton() {
  return (
    <Button el="anchor" url="/" newTab buttonStyle="secondary" size="small" margin={false} aria-label="사이트 보기 (새 탭)">
      사이트 보기 ↗
    </Button>
  )
}
