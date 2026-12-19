import type { Metadata } from 'next'

import { PageHead, Placeholder } from '@/components/PageHead'

export const metadata: Metadata = { title: '개인정보처리방침', description: '리온IT의 개인정보 처리 방침이에요.' }

export default function PrivacyPage() {
  return (
    <>
      <PageHead title="개인정보처리방침" description="리온IT의 개인정보 처리 방침이에요." />
      <div className="container-site">
        <Placeholder>리온IT에서 확정한 개인정보처리방침이 들어갈 자리예요.</Placeholder>
      </div>
    </>
  )
}
