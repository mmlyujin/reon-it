import type { CollectionConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from '../access'
import { revalidateSiteOnChange, revalidateSiteOnDelete } from '../hooks/revalidateSite'
import { seoFields } from '../fields/seo'
import { slugField } from '../fields/slug'

/** 매입 가이드 (블로그형, 검색 유입용) — 2단계에서 화면 공개 */
export const Guides: CollectionConfig = {
  slug: 'guides',
  labels: { singular: '매입 가이드', plural: '매입 가이드' },
  admin: {
    group: '콘텐츠',
    useAsTitle: 'title',
    defaultColumns: ['title', 'publishedAt', '_status'],
  },
  defaultSort: '-publishedAt',
  versions: { drafts: true },
  hooks: { afterChange: [revalidateSiteOnChange], afterDelete: [revalidateSiteOnDelete] },
  access: {
    read: publishedOrAuthenticated,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    { name: 'title', label: '제목', type: 'text', required: true },
    { name: 'excerpt', label: '요약', type: 'textarea', maxLength: 200 },
    { name: 'coverImage', label: '대표 이미지', type: 'upload', relationTo: 'media' },
    { name: 'body', label: '본문', type: 'richText', required: true },
    {
      name: 'publishedAt',
      label: '게시일',
      type: 'date',
      index: true,
      admin: { position: 'sidebar' },
    },
    slugField('title'),
    seoFields,
  ],
}
