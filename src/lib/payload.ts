import config from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { InquiryFormRules } from './inquiry/rules'

export const getPayloadClient = () => getPayload({ config })

/** 한 번의 화면 그리기 안에서 같은 설정을 여러 번 읽지 않도록 묶어 둬요 */
export const getSiteSettings = cache(async () => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 1 })
})

export const getNavigation = cache(async () => {
  const payload = await getPayloadClient()
  return payload.findGlobal({ slug: 'navigation', depth: 0 })
})

export const getInquiryFormRules = cache(async (): Promise<InquiryFormRules> => {
  const payload = await getPayloadClient()
  const g = await payload.findGlobal({ slug: 'inquiry-form', depth: 0 })
  return {
    region: g.region ?? 'required',
    modelName: g.modelName ?? 'required',
    condition: g.condition ?? 'optional',
    accessories: g.accessories ?? 'optional',
    photos: g.photos ?? 'optional',
    preferredMethod: g.preferredMethod ?? 'required',
    message: g.message ?? 'optional',
    maxPhotos: Math.min(Math.max(g.maxPhotos ?? 10, 1), 10),
    methods: (g.methods ?? []).map((m) => m.label).filter(Boolean),
    consentText: g.consentText ?? '',
    completionMessage: g.completionMessage ?? '견적 신청이 접수되었습니다.',
  }
})

/** 홈에 보여줄 최신 매입 후기 (게시된 것만) */
export const getLatestReviews = cache(async (limit = 4) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'reviews',
    where: { _status: { equals: 'published' } },
    sort: '-tradeDate',
    limit,
    depth: 1,
  })
  return res.docs
})

/** 홈에 보여줄 자주 묻는 질문 (게시된 것, 정렬 순서대로) */
export const getHomeFaqs = cache(async (limit = 4) => {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'faqs',
    where: { isPublished: { equals: true } },
    sort: 'sortOrder',
    limit,
    depth: 0,
  })
  return res.docs
})
