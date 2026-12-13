import type { CollectionConfig } from 'payload'

import { authenticated, visibleOrAuthenticated } from '../access'
import { revalidateSiteOnChange, revalidateSiteOnDelete } from '../hooks/revalidateSite'

export const PRICE_CATEGORIES = [
  { label: '노트북', value: 'laptop' },
  { label: '맥북', value: 'macbook' },
  { label: '태블릿·아이패드', value: 'tablet' },
  { label: '데스크톱', value: 'desktop' },
  { label: '모니터', value: 'monitor' },
  { label: '그래픽카드', value: 'gpu' },
  { label: 'RAM·SSD 등 부품', value: 'parts' },
] as const

/**
 * 매입 단가표. 한 줄 = 모델 하나.
 * 엑셀 일괄 업로드와 관리자 화면 개별 수정 모두 이 컬렉션을 사용해요.
 */
export const PriceItems: CollectionConfig = {
  slug: 'price-items',
  labels: { singular: '단가', plural: '매입 단가표' },
  admin: {
    group: '단가표',
    useAsTitle: 'modelName',
    defaultColumns: ['category', 'manufacturer', 'modelName', 'spec', 'priceMax', 'isPublished'],
    listSearchableFields: ['modelName', 'manufacturer', 'spec', 'searchKeywords'],
  },
  defaultSort: 'sortOrder',
  hooks: { afterChange: [revalidateSiteOnChange], afterDelete: [revalidateSiteOnDelete] },
  access: {
    read: visibleOrAuthenticated,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'category', label: '분류', type: 'select', required: true, index: true, options: [...PRICE_CATEGORIES] },
        { name: 'manufacturer', label: '제조사', type: 'text', required: true, index: true },
      ],
    },
    { name: 'modelName', label: '모델명', type: 'text', required: true, index: true },
    { name: 'spec', label: '사양 (CPU·RAM·저장장치 등)', type: 'text' },
    {
      name: 'searchKeywords',
      label: '검색용 별칭',
      type: 'text',
      admin: { description: '고객이 다르게 검색할 만한 이름. 예: 그램, gram, 엘지그램' },
    },
    {
      type: 'row',
      fields: [
        { name: 'priceMin', label: '예상 매입가 최저(원)', type: 'number', min: 0 },
        { name: 'priceMax', label: '예상 매입가 최고(원)', type: 'number', min: 0, required: true },
      ],
    },
    { name: 'note', label: '비고', type: 'text' },
    {
      name: 'isPublished',
      label: '사이트에 공개',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'sortOrder',
      label: '정렬 순서',
      type: 'number',
      defaultValue: 0,
      admin: { position: 'sidebar', description: '작은 숫자가 먼저 보여요.' },
    },
  ],
}
