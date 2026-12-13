import { after } from 'next/server'

import { parseSubmission } from '@/lib/inquiry/parseSubmission'
import { hitDbLimits, hitIpLimit } from '@/lib/inquiry/rateLimit'
import { LIMITS } from '@/lib/inquiry/rules'
import { absoluteBaseURL, allowedOrigins } from '@/lib/origins'
import { getInquiryFormRules, getPayloadClient } from '@/lib/payload'

/**
 * 견적 신청 접수 (개인·기업 공통).
 * 방문자가 문의를 만들 수 있는 유일한 경로예요. 여기서 검사를 모두 통과해야 저장돼요.
 */
export const dynamic = 'force-dynamic'

type Body =
  | { ok: true; message: string }
  | { ok: false; message: string; errors?: Record<string, string> }

const json = (body: Body, status = 200) => Response.json(body, { status })

const clientIp = (req: Request): string | null =>
  req.headers.get('x-real-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? null

export async function POST(request: Request) {
  // 1) 다른 사이트에서 몰래 보내는 요청 차단
  const origin = request.headers.get('origin')
  if (origin && !allowedOrigins().includes(origin)) {
    return json({ ok: false, message: '잘못된 요청이에요.' }, 403)
  }

  // 2) 너무 큰 요청 차단 (사진은 화면에서 미리 압축해서 보내요)
  const length = Number(request.headers.get('content-length') ?? 0)
  if (length > LIMITS.requestBytes) {
    return json({ ok: false, message: '사진 용량이 너무 커요. 사진 수를 줄여서 다시 보내 주세요.' }, 413)
  }

  if (hitIpLimit(clientIp(request))) {
    return json({ ok: false, message: '신청이 너무 잦아요. 잠시 후 다시 시도하거나 전화로 문의해 주세요.' }, 429)
  }

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return json({ ok: false, message: '신청 내용을 읽지 못했어요. 다시 시도해 주세요.' }, 400)
  }

  const rules = await getInquiryFormRules()

  // 3) 자동 프로그램 차단: 사람 눈에 안 보이는 칸이 채워졌으면 저장하지 않고 성공처럼 응답
  if (typeof form.get('website') === 'string' && (form.get('website') as string).length > 0) {
    return json({ ok: true, message: rules.completionMessage })
  }
  // 페이지를 연 지 3초도 안 돼서 제출 → 자동 프로그램으로 판단
  const startedAt = Number(form.get('startedAt'))
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < LIMITS.minFillMs) {
    return json({ ok: false, message: '잠시 후 다시 제출해 주세요.' }, 400)
  }

  // 4) 입력값 검사
  const parsed = await parseSubmission(form, rules)
  if (!parsed.ok) {
    return json({ ok: false, message: '입력 내용을 확인해 주세요.', errors: parsed.errors }, 422)
  }
  const data = parsed.data

  const payload = await getPayloadClient()

  // 5) 같은 연락처·사이트 전체 도배 제한
  const limited = await hitDbLimits(payload, data.phone)
  if (limited) {
    return json(
      {
        ok: false,
        message:
          limited === 'phone'
            ? '같은 연락처로 1시간 안에 여러 번 신청하셨어요. 접수된 내용은 확인 중이니 잠시만 기다려 주세요.'
            : '지금 신청이 몰리고 있어요. 잠시 후 다시 시도하거나 전화로 문의해 주세요.',
      },
      429,
    )
  }

  // 6) 저장 — 사진 먼저, 실패하면 올린 사진도 지워요
  const photoIds: number[] = []
  try {
    const stamp = Date.now()
    for (const [i, photo] of data.photos.entries()) {
      const doc = await payload.create({
        collection: 'inquiry-photos',
        data: {},
        file: { data: photo.data, mimetype: photo.mimetype, name: `inquiry-${stamp}-${i + 1}.${photo.ext}`, size: photo.size },
        overrideAccess: true,
      })
      photoIds.push(doc.id)
    }

    const inquiry = await payload.create({
      collection: 'inquiries',
      data: {
        type: data.type,
        status: 'received',
        name: data.name,
        phone: data.phone,
        region: data.region,
        modelName: data.modelName,
        condition: data.condition,
        accessories: data.accessories,
        preferredMethod: data.preferredMethod,
        message: data.message,
        business: data.business,
        photos: photoIds,
        consent: {
          requiredAgreed: data.consent.requiredAgreed,
          optionalAgreed: data.consent.optionalAgreed,
          agreedAt: new Date().toISOString(),
          textSnapshot: rules.consentText,
        },
      },
      overrideAccess: true,
    })

    // 7) 관리자 알림 — 응답을 먼저 보내고 뒤에서 처리
    after(() => notifyAdmin(inquiry.id, data.type, data.name, data.phone, data.modelName))

    return json({ ok: true, message: rules.completionMessage })
  } catch (err) {
    // Vercel 로그에서 한 줄로 원인이 보이도록 핵심만 기록 (개인정보·키는 남기지 않음)
    const e = err as { name?: string; message?: string; Code?: string; $metadata?: { httpStatusCode?: number } }
    console.error(
      `[견적 신청 저장 실패] ${e?.name ?? 'Error'}: ${e?.message ?? String(err)}` +
        (e?.Code ? ` | S3 코드: ${e.Code}` : '') +
        (e?.$metadata?.httpStatusCode ? ` | HTTP ${e.$metadata.httpStatusCode}` : '') +
        ` | 사진 ${data.photos.length}장 중 ${photoIds.length}장 저장됨`,
    )
    if (photoIds.length > 0) {
      await payload
        .delete({ collection: 'inquiry-photos', where: { id: { in: photoIds } }, overrideAccess: true })
        .catch(() => undefined)
    }
    return json({ ok: false, message: '접수 중 문제가 생겼어요. 잠시 후 다시 시도하거나 전화로 문의해 주세요.' }, 500)
  }
}

/**
 * 새 문의 알림 메일. 사이트 설정의 이메일이 있고 메일 발송 설정이 되어 있을 때 보내요.
 * (문자·알림톡은 사업자등록 후 연결 예정)
 */
async function notifyAdmin(id: number, type: string, name: string, phone: string, modelName?: string) {
  const payload = await getPayloadClient()
  try {
    const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    const to = settings.company?.email
    if (!to) return
    const base = absoluteBaseURL()
    await payload.sendEmail({
      to,
      subject: `[리온IT] 새 ${type === 'business' ? '기업' : ''} 견적 신청 — ${name}`,
      text: [
        `이름: ${name}`,
        `연락처: ${phone}`,
        modelName ? `모델명: ${modelName}` : null,
        '',
        `관리자 화면에서 보기: ${base}/admin/collections/inquiries/${id}`,
      ]
        .filter((l) => l !== null)
        .join('\n'),
    })
  } catch (err) {
    payload.logger.error({ err }, '새 문의 알림 발송 실패')
  }
}
