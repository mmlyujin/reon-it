import type { Metadata } from 'next'

import { PageHead, Placeholder } from '@/components/PageHead'

export const metadata: Metadata = { title: '데이터 삭제 안내', description: '매입한 기기의 저장장치는 종류에 맞는 방식으로 삭제해요.' }

export default function PurchaseDataErasurePage() {
  return (
    <>
      <PageHead
        title="데이터 삭제 안내"
        description="매입한 기기의 저장장치는 종류에 맞는 방식으로 삭제해요."
        crumbs={[{ label: '홈', href: '/' }, { label: '매입 안내', href: '/purchase' }, { label: '데이터 삭제 안내' }]}
      />
      <div className="container-site">
        <Placeholder>데이터 삭제 방식과 기업·기관 삭제 확인서 안내가 들어갈 자리예요.</Placeholder>
      </div>
    </>
  )
}
