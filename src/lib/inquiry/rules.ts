/**
 * 견적 신청 규칙 — 서버 검증과 화면이 같이 써요.
 */

export type FieldUsage = 'required' | 'optional' | 'hidden'

export const CONFIGURABLE_FIELDS = [
  'region',
  'modelName',
  'condition',
  'accessories',
  'photos',
  'preferredMethod',
  'message',
] as const

export type ConfigurableField = (typeof CONFIGURABLE_FIELDS)[number]

export type InquiryFormRules = Record<ConfigurableField, FieldUsage> & {
  maxPhotos: number
  methods: string[]
  consentText: string
  completionMessage: string
}

export const LIMITS = {
  name: 30,
  region: 50,
  modelName: 100,
  condition: 1000,
  accessories: 200,
  message: 2000,
  companyName: 100,
  quantityMax: 100000,
  /** 압축 후 사진 한 장 최대 크기 */
  photoBytes: 2 * 1024 * 1024,
  /**
   * 요청 전체 최대 크기. Vercel 함수는 요청 본문이 4.5MB를 넘으면 거부하므로
   * 그보다 조금 작게 잡고, 사진은 브라우저에서 압축해서 보내요.
   */
  requestBytes: 4.3 * 1024 * 1024,
  /** 같은 연락처로 1시간에 신청 가능한 횟수 */
  perPhonePerHour: 3,
  /** 사이트 전체 1분당 최대 신청 수 (도배 방지) */
  globalPerMinute: 20,
  /** 페이지를 연 뒤 최소 작성 시간 (자동 프로그램 차단) */
  minFillMs: 3000,
} as const

export const FIELD_LABELS: Record<ConfigurableField, string> = {
  region: '지역',
  modelName: '모델명',
  condition: '제품 상태',
  accessories: '구성품',
  photos: '사진',
  preferredMethod: '희망 매입 방식',
  message: '추가 문의',
}

/** 숫자만 남겨 010-1234-5678 / 02-123-4567 형태로 맞춰요. 잘못된 번호면 null */
export const normalizePhone = (raw: string): string | null => {
  const d = raw.replace(/\D/g, '')
  if (/^01[016789]\d{7,8}$/.test(d)) {
    return d.length === 10 ? `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}` : `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`
  }
  if (/^02\d{7,8}$/.test(d)) {
    return d.length === 9 ? `02-${d.slice(2, 5)}-${d.slice(5)}` : `02-${d.slice(2, 6)}-${d.slice(6)}`
  }
  if (/^0[3-9]\d{8,9}$/.test(d)) {
    return d.length === 10 ? `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}` : `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`
  }
  if (/^(050\d|070|080)\d{7,8}$/.test(d)) return d.replace(/^(\d{3,4})(\d{3,4})(\d{4})$/, '$1-$2-$3')
  return null
}

/** 입력하는 동안 하이픈 자동 삽입 (화면용) */
export const formatPhoneInput = (raw: string): string => {
  const d = raw.replace(/\D/g, '').slice(0, 11)
  if (d.startsWith('02')) {
    if (d.length <= 2) return d
    if (d.length <= 5) return `${d.slice(0, 2)}-${d.slice(2)}`
    if (d.length <= 9) return `${d.slice(0, 2)}-${d.slice(2, 5)}-${d.slice(5)}`
    return `${d.slice(0, 2)}-${d.slice(2, 6)}-${d.slice(6, 10)}`
  }
  if (d.length <= 3) return d
  if (d.length <= 6) return `${d.slice(0, 3)}-${d.slice(3)}`
  if (d.length <= 10) return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`
  return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`
}
