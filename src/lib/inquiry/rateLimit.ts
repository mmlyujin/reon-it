import type { Payload } from 'payload'

import { LIMITS } from './rules'

/**
 * 접속 주소(IP)별 짧은 시간 제한 — 서버 메모리에만 잠깐 두고 저장하지 않아요.
 * 서버가 여러 대로 나뉘면 각자 따로 세기 때문에 '1차 방어'용이고,
 * 확실한 제한은 아래 DB 기준 제한(연락처별·전체)이 맡아요.
 */
const WINDOW_MS = 10 * 60 * 1000
const PER_IP = 5
const hits = new Map<string, number[]>()

export const hitIpLimit = (ip: string | null): boolean => {
  if (!ip) return false
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) {
    for (const [key, times] of hits) if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key)
  }
  return recent.length > PER_IP
}

/** DB 기준: 같은 연락처 1시간 3회, 사이트 전체 1분 20회 */
export const hitDbLimits = async (payload: Payload, phone: string): Promise<'phone' | 'global' | null> => {
  const hourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString()
  const minuteAgo = new Date(Date.now() - 60 * 1000).toISOString()

  const [byPhone, global] = await Promise.all([
    payload.count({
      collection: 'inquiries',
      where: { and: [{ phone: { equals: phone } }, { createdAt: { greater_than: hourAgo } }] },
      overrideAccess: true,
    }),
    payload.count({
      collection: 'inquiries',
      where: { createdAt: { greater_than: minuteAgo } },
      overrideAccess: true,
    }),
  ])

  if (byPhone.totalDocs >= LIMITS.perPhonePerHour) return 'phone'
  if (global.totalDocs >= LIMITS.globalPerMinute) return 'global'
  return null
}
