import type { CollectionConfig } from 'payload'

import { authenticated } from '../access'

/** 관리자 계정. 공개 가입 없음 — 로그인한 관리자만 새 계정을 만들 수 있어요. */
export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: '관리자', plural: '관리자' },
  admin: {
    useAsTitle: 'email',
    group: '설정',
  },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000, // 5회 실패 시 10분 잠금
    tokenExpiration: 60 * 60 * 8, // 8시간
  },
  access: {
    create: authenticated,
    read: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [{ name: 'name', label: '이름', type: 'text' }],
}
