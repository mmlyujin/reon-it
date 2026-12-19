import type { Metadata } from 'next'

import { PageHead, Placeholder } from '@/components/PageHead'

export const metadata: Metadata = { title: '매입 후기', description: '리온IT의 실제 매입 사례예요.' }

export default function ReviewsPage() {
  return (
    <>
      <PageHead title="매입 후기" description="리온IT의 실제 매입 사례예요." />
      <div className="container-site">
        <Placeholder>매입 후기 목록이 들어갈 자리예요.</Placeholder>
      </div>
    </>
  )
}
