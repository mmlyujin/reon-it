import config from '@payload-config'
import { timingSafeEqual } from 'crypto'
import { getPayload } from 'payload'

/**
 * 개인정보 보관 기간이 지난 문의 자동 파기.
 * 처리 완료(입금 완료·취소·반송) 후 3개월이 지난 문의와 그 사진을 삭제해요.
 * Vercel Cron이 하루 한 번 호출 (vercel.json). CRON_SECRET이 맞을 때만 실행.
 */
const RETENTION_MONTHS = 3

const isAuthorized = (header: string | null): boolean => {
  const secret = process.env.CRON_SECRET
  if (!secret || !header) return false
  const expected = Buffer.from(`Bearer ${secret}`)
  const received = Buffer.from(header)
  return expected.length === received.length && timingSafeEqual(expected, received)
}

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  if (!isAuthorized(request.headers.get('authorization'))) {
    return new Response('Unauthorized', { status: 401 })
  }

  const payload = await getPayload({ config })
  const cutoff = new Date()
  cutoff.setMonth(cutoff.getMonth() - RETENTION_MONTHS)

  const expired = await payload.find({
    collection: 'inquiries',
    where: { completedAt: { less_than: cutoff.toISOString() } },
    depth: 0,
    limit: 500,
    pagination: false,
    overrideAccess: true,
  })

  let deletedInquiries = 0
  let deletedPhotos = 0

  for (const inquiry of expired.docs) {
    const photoIds = (inquiry.photos ?? []).map((p) => (typeof p === 'object' ? p.id : p))

    await payload.delete({ collection: 'inquiries', id: inquiry.id, overrideAccess: true })
    deletedInquiries++

    if (photoIds.length > 0) {
      const result = await payload.delete({
        collection: 'inquiry-photos',
        where: { id: { in: photoIds } },
        overrideAccess: true,
      })
      deletedPhotos += result.docs.length
    }
  }

  payload.logger.info(
    `개인정보 파기: 문의 ${deletedInquiries}건, 사진 ${deletedPhotos}장 (기준일 ${cutoff.toISOString()})`,
  )

  return Response.json({ deletedInquiries, deletedPhotos, cutoff: cutoff.toISOString() })
}
