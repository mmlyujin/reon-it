import type { CollectionConfig } from 'payload'

import { authenticated, visibleOrAuthenticated } from '../access'
import { revalidateSiteOnChange, revalidateSiteOnDelete } from '../hooks/revalidateSite'

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'FAQ', plural: '자주 묻는 질문' },
  admin: {
    group: '고객센터',
    useAsTitle: 'question',
    defaultColumns: ['question', 'category', 'sortOrder', 'isPublished'],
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
    { name: 'question', label: '질문', type: 'text', required: true },
    { name: 'answer', label: '답변', type: 'textarea', required: true },
    {
      name: 'category',
      label: '분류',
      type: 'select',
      defaultValue: 'general',
      options: [
        { label: '일반', value: 'general' },
        { label: '견적·정산', value: 'price' },
        { label: '매입 방식', value: 'method' },
        { label: '매입 불가 기준', value: 'rejection' },
        { label: '데이터 삭제', value: 'data' },
        { label: '기업 매입', value: 'business' },
      ],
    },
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
      admin: { position: 'sidebar' },
    },
  ],
}
