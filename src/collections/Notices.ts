import type { CollectionConfig } from 'payload'

import { authenticated, publishedOrAuthenticated } from '../access'
import { revalidateSiteOnChange, revalidateSiteOnDelete } from '../hooks/revalidateSite'

export const Notices: CollectionConfig = {
  slug: 'notices',
  labels: { singular: '공지사항', plural: '공지사항' },
  admin: {
    group: '고객센터',
    useAsTitle: 'title',
    defaultColumns: ['title', 'pinned', 'createdAt', '_status'],
  },
  defaultSort: '-createdAt',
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
    { name: 'body', label: '내용', type: 'richText', required: true },
    {
      name: 'pinned',
      label: '상단 고정',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
  ],
}
