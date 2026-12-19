import type { Metadata } from 'next'

import { InquiryForm } from '@/components/inquiry/InquiryForm'
import { PageHead } from '@/components/PageHead'
import type { Media } from '@/payload-types'
import { getInquiryFormRules, getSiteSettings } from '@/lib/payload'

export const metadata: Metadata = {
  title: '기업·기관 매입',
  description: '기업·학교·관공서 업무용 노트북과 IT기기를 한 번에 매입해요. 세금계산서와 데이터 삭제 확인서 발급을 지원해요.',
}

/* 문구는 클라이언트 체크리스트 답변 기반 초안이에요. (리온IT 검토 후 확정) */
const POINTS = [
  { title: '대량 일괄 매입', text: '사무실 이전·장비 교체로 생긴 노트북, 데스크톱, 모니터를 한 번에 매입해요.' },
  { title: '세금계산서·증빙', text: '거래 유형에 맞게 세금계산서와 관련 증빙 처리를 지원해요.' },
  { title: '데이터 삭제 확인서', text: '실제 데이터 삭제 작업을 한 제품에 한해 삭제 확인서를 발급해요.' },
]

export default async function BusinessPage() {
  const [rules, settings] = await Promise.all([getInquiryFormRules(), getSiteSettings()])
  const hero = typeof settings.businessHeroImage === 'object' ? (settings.businessHeroImage as Media | null) : null

  return (
    <>
      <PageHead
        variant="photo"
        title="IT 자산 정리, 한 번에 안전하게"
        description="기업·학교·관공서 대량 매입. 세금계산서와 데이터 삭제 확인서까지."
        crumbs={[{ label: '홈', href: '/' }, { label: '기업·기관 매입' }]}
        imageUrl={hero?.sizes?.hero?.url || hero?.url}
      >
        <a href="#business-form-title" className="btn btn-primary btn-lg">
          대량 매입 문의
        </a>
      </PageHead>
      <div className="container-site">
        <section className="section">
          <ul className="card-grid">
            {POINTS.map((p) => (
              <li key={p.title} className="card reveal">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="section" aria-labelledby="business-form-title">
          <h2 id="business-form-title">대량 매입 문의</h2>
          <InquiryForm rules={rules} defaultType="business" lockType />
        </section>
      </div>
    </>
  )
}
