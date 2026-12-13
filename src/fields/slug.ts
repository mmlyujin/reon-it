import type { Field, FieldHook } from 'payload'

const toSlug = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')

const formatSlug =
  (fallbackField: string): FieldHook =>
  ({ value, data }) => {
    if (typeof value === 'string' && value.length > 0) return toSlug(value)
    const fallback = data?.[fallbackField]
    if (typeof fallback === 'string' && fallback.length > 0) return toSlug(fallback)
    return value
  }

/** 주소창에 쓰일 글 주소. 비워두면 제목으로 자동 생성 */
export const slugField = (fallbackField = 'title'): Field => ({
  name: 'slug',
  label: '주소(슬러그)',
  type: 'text',
  index: true,
  unique: true,
  admin: {
    position: 'sidebar',
    description: '비워두면 제목으로 자동 생성돼요. 예: 광주-그램-출장-매입',
  },
  hooks: { beforeValidate: [formatSlug(fallbackField)] },
})
