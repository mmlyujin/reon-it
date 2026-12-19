import type { Metadata } from 'next'

import { PageHead, Placeholder } from '@/components/PageHead'

export const metadata: Metadata = { title: '매각 전 준비', description: '판매 전에 계정 로그아웃과 활성화 잠금 해제를 확인해 주세요.' }

export default function PurchasePreparePage() {
  return (
    <>
      <PageHead
        title="매각 전 준비"
        description="판매 전에 계정 로그아웃과 활성화 잠금 해제를 확인해 주세요."
        crumbs={[{ label: '홈', href: '/' }, { label: '매입 안내', href: '/purchase' }, { label: '매각 전 준비' }]}
      />
      <div className="container-site">
        <Placeholder>제조사별 계정 로그아웃·초기화 방법 안내가 들어갈 자리예요.</Placeholder>
      </div>
    </>
  )
}
