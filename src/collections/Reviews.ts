import type { CollectionConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from '../access'
import { revalidateSiteOnChange, revalidateSiteOnDelete } from '../hooks/revalidateSite'
import { seoFields } from '../fields/seo'
import { slugField } from '../fields/slug'

/** 매입 후기·사례. 관리자가 작성 (사진 + 지역·모델·수량 제목 + 날짜) */
export const Reviews: CollectionConfig = {
  slug: 'reviews',
  labels: { singular: '매입 후기', plural: '매입 후기' },
  admin: {
    group: '콘텐츠',
    useAsTitle: 'title',
    defaultColumns: ['title', 'region', 'modelName', 'tradeDate', '_status'],
  },
  defaultSort: '-tradeDate',
  versions: { drafts: true },
  hooks: { afterChange: [revalidateSiteOnChange], afterDelete: [revalidateSiteOnDelete] },
  access: {
    read: publishedOrAuthenticated,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    {
      name: 'title',
      label: '제목',
      type: 'text',
      required: true,
      admin: { description: '예: 광주 광산구 LG 그램 15인치 3대 출장 매입' },
    },
    { name: 'thumbnail', label: '대표 사진', type: 'upload', relationTo: 'media', required: true },
    {
      type: 'row',
      fields: [
        { name: 'modelName', label: '모델명', type: 'text' },
        { name: 'region', label: '매입 지역', type: 'text' },
        { name: 'quantity', label: '매입 수량(대)', type: 'number', min: 1, defaultValue: 1 },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'tradeDate', label: '매입 날짜', type: 'date', required: true, index: true },
        { name: 'price', label: '매입 금액(원)', type: 'number', min: 0 },
        { name: 'showPrice', label: '매입 금액 공개', type: 'checkbox', defaultValue: false },
      ],
    },
    { name: 'photos', label: '추가 사진', type: 'upload', relationTo: 'media', hasMany: true },
    { name: 'body', label: '내용', type: 'richText' },
    slugField('title'),
    seoFields,
  ],
}
