import type { Metadata } from 'next'

import { PageHead, Placeholder } from '@/components/PageHead'

export const metadata: Metadata = { title: '이용약관', description: '리온IT 사이트 이용약관이에요.' }

export default function TermsPage() {
  return (
    <>
      <PageHead title="이용약관" description="리온IT 사이트 이용약관이에요." />
      <div className="container-site">
        <Placeholder>리온IT에서 확정한 이용약관이 들어갈 자리예요.</Placeholder>
      </div>
    </>
  )
}
