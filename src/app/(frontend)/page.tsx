import Link from 'next/link'

import { Placeholder } from '@/components/PageHead'
import { getSiteSettings } from '@/lib/payload'

export default async function HomePage() {
  const settings = await getSiteSettings()
  const tel = settings.phone?.replace(/[^0-9]/g, '')

  return (
    <>
      <section className="page-head" style={{ padding: '56px 0' }}>
        <div className="container">
          <h1>
            중고 노트북·IT기기,
            <br />
            리온IT가 제값에 매입해요
          </h1>
          <p>모델명과 사진만 보내주시면 예상 매입가를 빠르게 알려드려요. 고장·파손 제품도 상담 가능해요.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 24 }}>
            <Link href="/inquiry" className="btn btn-primary">
              견적 신청하기
            </Link>
            <Link href="/prices" className="btn btn-outline">
              매입 시세 보기
            </Link>
            {tel && (
              <a href={`tel:${tel}`} className="btn btn-outline">
                전화 {settings.phone}
              </a>
            )}
          </div>
        </div>
      </section>
      <div className="container">
        <Placeholder>홈 화면 섹션 구성(와이어프레임)이 확정되면 채워질 자리예요.</Placeholder>
      </div>
    </>
  )
}
