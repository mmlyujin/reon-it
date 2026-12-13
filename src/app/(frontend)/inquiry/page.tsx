import type { Metadata } from 'next'

import { InquiryForm } from '@/components/inquiry/InquiryForm'
import { PageHead } from '@/components/PageHead'
import { getInquiryFormRules, getSiteSettings } from '@/lib/payload'

export const metadata: Metadata = {
  title: '견적 신청',
  description: '모델명과 사진을 보내주시면 예상 매입가를 빠르게 안내해 드려요.',
}

type Props = { searchParams: Promise<{ type?: string; model?: string }> }

export default async function InquiryPage({ searchParams }: Props) {
  const [{ type, model }, rules, settings] = await Promise.all([searchParams, getInquiryFormRules(), getSiteSettings()])

  return (
    <>
      <PageHead title="견적 신청" description="모델명과 사진을 보내주시면 예상 매입가를 빠르게 안내해 드려요." />
      <div className="container">
        <InquiryForm
          rules={rules}
          defaultType={type === 'business' ? 'business' : 'personal'}
          defaultModel={typeof model === 'string' ? model.slice(0, 100) : ''}
          kakaoUrl={settings.kakaoChannelUrl}
        />
      </div>
    </>
  )
}
