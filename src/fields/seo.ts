import type { Field } from 'payload'

/** 검색 노출용 제목·설명. 비워두면 글 제목과 요약을 사용 */
export const seoFields: Field = {
  name: 'seo',
  label: '검색 노출 설정',
  type: 'group',
  admin: { position: 'sidebar' },
  fields: [
    { name: 'title', label: '검색 결과 제목', type: 'text' },
    { name: 'description', label: '검색 결과 설명', type: 'textarea', maxLength: 160 },
  ],
}
