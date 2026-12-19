import type { Metadata } from 'next'

import { PageHead, Placeholder } from '@/components/PageHead'

export const metadata: Metadata = { title: '자주 묻는 질문', description: '매입 전에 많이 묻는 질문을 모았어요.' }

export default function SupportFaqPage() {
  return (
    <>
      <PageHead
        title="자주 묻는 질문"
        description="매입 전에 많이 묻는 질문을 모았어요."
        crumbs={[{ label: '홈', href: '/' }, { label: '고객센터', href: '/support' }, { label: '자주 묻는 질문' }]}
      />
      <div className="container-site">
        <Placeholder>FAQ 목록이 들어갈 자리예요.</Placeholder>
      </div>
    </>
  )
}
