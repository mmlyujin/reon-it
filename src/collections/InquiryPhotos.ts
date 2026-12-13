import type { CollectionConfig } from 'payload'

import { authenticated } from '../access'

/**
 * 고객이 문의할 때 올린 제품 사진 (비공개).
 * 방문자는 REST API로 직접 올리거나 볼 수 없고,
 * 문의 접수 경로(서버)에서만 생성돼요. 파일 주소도 관리자만 열 수 있어요.
 */
export const InquiryPhotos: CollectionConfig = {
  slug: 'inquiry-photos',
  labels: { singular: '문의 사진', plural: '문의 사진' },
  admin: { group: '문의', hidden: ({ user }) => !user },
  access: {
    read: authenticated,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [],
  upload: {
    // HEIC는 서버 이미지 처리기(sharp)가 읽지 못해서, 브라우저에서 JPG로 바꿔 올려요
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
    formatOptions: { format: 'webp', options: { quality: 80 } },
    resizeOptions: { width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true },
    imageSizes: [{ name: 'thumbnail', width: 400 }],
    adminThumbnail: 'thumbnail',
  },
}
