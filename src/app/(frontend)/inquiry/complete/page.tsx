import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHead } from '@/components/PageHead'
import { getInquiryFormRules, getSiteSettings } from '@/lib/payload'

/*
 * 견적 신청 완료 화면 (별도 주소).
 * - 같은 신청 화면 안에서 완료 상태만 바꾸면 '견적 신청' 버튼을 눌러도 화면이 그대로라서 분리했어요
 * - 새로고침해도 다시 제출되지 않고, 방문 통계에서 '신청 완료' 수를 주소로 셀 수 있어요
 */
export const metadata: Metadata = {
  title: '견적 신청 완료',
  robots: { index: false, follow: false },
}

export default async function InquiryCompletePage() {
  const [rules, settings] = await Promise.all([getInquiryFormRules(), getSiteSettings()])
  const tel = settings.phone?.replace(/[^0-9]/g, '')

  return (
    <>
      <PageHead
        title="견적 신청 완료"
        crumbs={[{ label: '홈', href: '/' }, { label: '견적 신청', href: '/inquiry' }, { label: '접수 완료' }]}
      />
      <div className="container-site">
        <div className="form-done" role="status">
          <h2>신청이 접수되었어요</h2>
          <p>{rules.completionMessage}</p>
          <div className="actions">
            <Link href="/" className="btn btn-outline">
              홈으로
            </Link>
            <Link href="/inquiry" className="btn btn-outline">
              다른 제품 추가 신청
            </Link>
            {settings.kakaoChannelUrl && (
              <a href={settings.kakaoChannelUrl} className="btn btn-kakao" target="_blank" rel="noopener noreferrer">
                카톡으로 바로 상담
              </a>
            )}
            {tel && (
              <a href={`tel:${tel}`} className="btn btn-primary">
                전화 상담
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
