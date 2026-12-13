import type { Metadata } from 'next'

import { PageHead, Placeholder } from '@/components/PageHead'

export const metadata: Metadata = { title: '공지사항', description: '리온IT 소식과 안내예요.' }

export default function SupportNoticesPage() {
  return (
    <>
      <PageHead title="공지사항" description="리온IT 소식과 안내예요." />
      <div className="container">
        <Placeholder>공지사항 목록이 들어갈 자리예요.</Placeholder>
      </div>
    </>
  )
}
