import {
  CONFIGURABLE_FIELDS,
  FIELD_LABELS,
  LIMITS,
  normalizePhone,
  type ConfigurableField,
  type InquiryFormRules,
} from './rules'
import { isHeic, sniffImage, type SniffedImage } from './sniffImage'

export type ParsedPhoto = SniffedImage & { data: Buffer; size: number }

export type ParsedInquiry = {
  type: 'personal' | 'business'
  name: string
  phone: string
  region?: string
  modelName?: string
  condition?: string
  accessories?: string
  preferredMethod?: string
  message?: string
  business?: {
    companyName?: string
    quantity?: number
    needTaxInvoice: boolean
    needErasureCert: boolean
  }
  photos: ParsedPhoto[]
  consent: { requiredAgreed: true; optionalAgreed: boolean }
}

export type ParseResult =
  | { ok: true; data: ParsedInquiry }
  | { ok: false; errors: Record<string, string> }

const text = (form: FormData, key: string, max: number): string => {
  const v = form.get(key)
  if (typeof v !== 'string') return ''
  // 제어문자 제거, 앞뒤 공백 제거, 최대 길이 자르기
  return v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max)
}

const TEXT_LIMITS: Record<Exclude<ConfigurableField, 'photos' | 'preferredMethod'>, number> = {
  region: LIMITS.region,
  modelName: LIMITS.modelName,
  condition: LIMITS.condition,
  accessories: LIMITS.accessories,
  message: LIMITS.message,
}

/**
 * 견적 신청 폼 내용을 검사해요.
 * - 이름·연락처·필수 동의는 항상 필수
 * - 나머지 항목은 관리자 화면의 '필수/선택/안 받음' 설정을 따름
 * - '선택' 항목은 선택 동의를 했을 때만 저장 (동의 없이 들어온 값은 버림)
 */
export const parseSubmission = async (form: FormData, rules: InquiryFormRules): Promise<ParseResult> => {
  const errors: Record<string, string> = {}

  const type = form.get('type') === 'business' ? 'business' : 'personal'

  const name = text(form, 'name', LIMITS.name)
  if (!name) errors.name = '이름을 입력해 주세요.'

  const phoneRaw = text(form, 'phone', 20)
  const phone = phoneRaw ? normalizePhone(phoneRaw) : null
  if (!phoneRaw) errors.phone = '연락처를 입력해 주세요.'
  else if (!phone) errors.phone = '연락처를 정확히 입력해 주세요. 예: 010-1234-5678'

  const requiredAgreed = form.get('consentRequired') === 'true'
  const optionalAgreed = form.get('consentOptional') === 'true'
  if (!requiredAgreed) errors.consentRequired = '개인정보 수집·이용(필수)에 동의해 주세요.'

  const keep = (field: ConfigurableField) =>
    rules[field] === 'required' || (rules[field] === 'optional' && optionalAgreed)

  const values: Partial<Record<ConfigurableField, string>> = {}
  for (const field of CONFIGURABLE_FIELDS) {
    if (field === 'photos' || field === 'preferredMethod') continue
    if (rules[field] === 'hidden') continue
    const v = text(form, field, TEXT_LIMITS[field])
    if (rules[field] === 'required' && !v) errors[field] = `${FIELD_LABELS[field]}을(를) 입력해 주세요.`
    if (v && keep(field)) values[field] = v
  }

  if (rules.preferredMethod !== 'hidden') {
    const v = text(form, 'preferredMethod', 50)
    if (v && !rules.methods.includes(v)) errors.preferredMethod = '희망 매입 방식을 목록에서 골라 주세요.'
    else if (!v && rules.preferredMethod === 'required') errors.preferredMethod = '희망 매입 방식을 골라 주세요.'
    else if (v && keep('preferredMethod')) values.preferredMethod = v
  }

  let business: ParsedInquiry['business']
  if (type === 'business') {
    const companyName = text(form, 'companyName', LIMITS.companyName)
    if (!companyName) errors.companyName = '회사·기관명을 입력해 주세요.'
    const qRaw = text(form, 'quantity', 10)
    const quantity = qRaw ? Number.parseInt(qRaw, 10) : undefined
    if (qRaw && (!Number.isFinite(quantity) || quantity! < 1 || quantity! > LIMITS.quantityMax)) {
      errors.quantity = '예상 수량을 숫자로 입력해 주세요.'
    }
    business = {
      companyName,
      quantity: quantity && Number.isFinite(quantity) ? quantity : undefined,
      needTaxInvoice: form.get('needTaxInvoice') === 'true',
      needErasureCert: form.get('needErasureCert') === 'true',
    }
  }

  // 사진
  const photos: ParsedPhoto[] = []
  const files = form.getAll('photos').filter((f): f is File => typeof f === 'object' && f !== null && 'arrayBuffer' in f && f.size > 0)
  if (rules.photos !== 'hidden') {
    if (rules.photos === 'required' && files.length === 0) errors.photos = '제품 사진을 1장 이상 올려 주세요.'
    if (files.length > rules.maxPhotos) errors.photos = `사진은 최대 ${rules.maxPhotos}장까지 올릴 수 있어요.`
    else if (keep('photos')) {
      for (const file of files) {
        if (file.size > LIMITS.photoBytes) {
          errors.photos = '사진 용량이 너무 커요. 다시 선택해 주세요.'
          break
        }
        const data = Buffer.from(await file.arrayBuffer())
        const sniffed = sniffImage(data)
        if (!sniffed) {
          errors.photos = isHeic(data)
            ? '아이폰 HEIC 사진은 올릴 수 없어요. 카메라 설정에서 "높은 호환성"을 고르거나 JPG로 올려 주세요.'
            : 'JPG·PNG·WEBP 사진만 올릴 수 있어요.'
          break
        }
        photos.push({ ...sniffed, data, size: data.length })
      }
    }
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors }

  return {
    ok: true,
    data: {
      type,
      name,
      phone: phone!,
      ...values,
      business,
      photos,
      consent: { requiredAgreed: true, optionalAgreed },
    },
  }
}
