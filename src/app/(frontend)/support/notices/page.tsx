import type { Metadata } from 'next'

import { PageHead, Placeholder } from '@/components/PageHead'

export const metadata: Metadata = { title: '공지사항', description: '리온IT 소식과 안내예요.' }

export default function SupportNoticesPage() {
  return (
    <>
      <PageHead
        title="공지사항"
        description="리온IT 소식과 안내예요."
        crumbs={[{ label: '홈', href: '/' }, { label: '고객센터', href: '/support' }, { label: '공지사항' }]}
      />
      <div className="container-site">
        <Placeholder>공지사항 목록이 들어갈 자리예요.</Placeholder>
      </div>
    </>
  )
}
