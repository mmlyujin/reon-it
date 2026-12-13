import type { Metadata } from 'next'

import { PageHead, Placeholder } from '@/components/PageHead'

export const metadata: Metadata = { title: '매입 시세', description: '모델명으로 검색해서 예상 매입가를 확인하세요. 최종 금액은 제품 상태 확인 후 정해져요.' }

export default function PricesPage() {
  return (
    <>
      <PageHead title="매입 시세" description="모델명으로 검색해서 예상 매입가를 확인하세요. 최종 금액은 제품 상태 확인 후 정해져요." />
      <div className="container">
        <Placeholder>단가표 검색 화면이 들어갈 자리예요.</Placeholder>
      </div>
    </>
  )
}
