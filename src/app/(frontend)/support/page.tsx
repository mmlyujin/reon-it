import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHead } from '@/components/PageHead'

export const metadata: Metadata = { title: '고객센터', description: '궁금한 점을 확인하세요.' }

export default function SupportPage() {
  return (
    <>
      <PageHead title="고객센터" description="궁금한 점을 확인하세요." />
      <div className="container-site">
        <ul className="card-grid">
          <li className="card">
            <h3><Link href="/support/notices">공지사항</Link></h3>
            <p>리온IT 소식과 안내</p>
          </li>
          <li className="card">
            <h3><Link href="/support/faq">자주 묻는 질문</Link></h3>
            <p>견적·정산·매입 방식 관련 질문</p>
          </li>
        </ul>
      </div>
    </>
  )
}
