import type { GlobalConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { hrefField } from '../fields/link'
import { revalidateSite } from '../hooks/revalidateSite'

/**
 * 상단 메뉴(GNB)·견적 신청 버튼·하단 링크.
 * 메뉴 이름·순서·링크는 여기서 바꾸고, 페이지 자체를 새로 만드는 건 개발이 필요해요.
 */
export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: '메뉴 설정',
  admin: {
    group: '설정',
    description: '메뉴 이름·순서·링크를 바꿀 수 있어요. 새 페이지가 필요하면 개발자에게 요청해 주세요.',
  },
  access: { read: anyone, update: authenticated },
  hooks: { afterChange: [revalidateSite] },
  fields: [
    {
      name: 'mainMenu',
      label: '상단 메뉴',
      type: 'array',
      maxRows: 7,
      admin: { description: '40~50대 고객이 보기 쉽게 5개 이내를 추천해요.' },
      defaultValue: [
        {
          label: '매입 안내',
          href: '/purchase',
          children: [
            { label: '매입 절차', href: '/purchase#process' },
            { label: '매입 방식', href: '/purchase#methods' },
            { label: '매입 품목', href: '/purchase#items' },
            { label: '매입 불가 기준', href: '/purchase#rejection' },
            { label: '매각 전 준비', href: '/purchase/prepare' },
            { label: '데이터 삭제 안내', href: '/purchase/data-erasure' },
          ],
        },
        { label: '매입 시세', href: '/prices' },
        { label: '기업·기관 매입', href: '/business' },
        { label: '매입 후기', href: '/reviews' },
        {
          label: '고객센터',
          href: '/support',
          children: [
            { label: '공지사항', href: '/support/notices' },
            { label: '자주 묻는 질문', href: '/support/faq' },
          ],
        },
      ],
      fields: [
        { name: 'label', label: '메뉴 이름', type: 'text', required: true },
        hrefField(),
        {
          name: 'children',
          label: '하위 메뉴',
          type: 'array',
          maxRows: 10,
          fields: [{ name: 'label', label: '메뉴 이름', type: 'text', required: true }, hrefField()],
        },
      ],
    },
    {
      name: 'cta',
      label: '강조 버튼 (메뉴 오른쪽)',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', label: '버튼 문구', type: 'text', defaultValue: '견적 신청' },
            hrefField('/inquiry'),
          ],
        },
      ],
    },
    {
      name: 'footerLinks',
      label: '하단 링크',
      type: 'array',
      maxRows: 8,
      defaultValue: [
        { label: '개인정보처리방침', href: '/privacy' },
        { label: '이용약관', href: '/terms' },
      ],
      fields: [{ name: 'label', label: '이름', type: 'text', required: true }, hrefField()],
    },
  ],
}
