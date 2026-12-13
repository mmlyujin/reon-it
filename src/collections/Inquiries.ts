import type { CollectionBeforeChangeHook, CollectionConfig } from 'payload'

import { authenticated } from '../access'

/** 처리 상태 — 클라이언트가 정한 매입 진행 단계 + 보류·취소·반송 */
export const INQUIRY_STATUSES = [
  { label: '상담 신청 (접수)', value: 'received' },
  { label: '예상 견적 안내', value: 'quoted' },
  { label: '제품 픽업', value: 'pickup' },
  { label: '제품 검수', value: 'inspecting' },
  { label: '최종 견적 확인', value: 'finalQuote' },
  { label: '입금 완료', value: 'paid' },
  { label: '보류', value: 'onHold' },
  { label: '취소', value: 'cancelled' },
  { label: '반송', value: 'returned' },
] as const

/** 이 상태가 되면 '처리 완료'로 보고, 개인정보 보관 기간(3개월) 계산을 시작해요 */
const CLOSED_STATUSES = ['paid', 'cancelled', 'returned']

const trackCompletion: CollectionBeforeChangeHook = ({ data, originalDoc }) => {
  const status = data.status ?? originalDoc?.status
  const wasClosed = originalDoc ? CLOSED_STATUSES.includes(originalDoc.status) : false
  const isClosed = CLOSED_STATUSES.includes(status)

  if (isClosed && !wasClosed) data.completedAt = new Date().toISOString()
  if (!isClosed) data.completedAt = null
  return data
}

/**
 * 매입 문의 (개인 + 기업).
 * 방문자는 직접 만들거나 볼 수 없어요 — 문의 접수 경로(서버)에서만 생성되고,
 * 목록·상세는 로그인한 관리자만 볼 수 있어요.
 */
export const Inquiries: CollectionConfig = {
  slug: 'inquiries',
  labels: { singular: '매입 문의', plural: '매입 문의' },
  admin: {
    group: '문의',
    useAsTitle: 'name',
    defaultColumns: ['name', 'phone', 'type', 'modelName', 'status', 'createdAt'],
    listSearchableFields: ['name', 'phone', 'modelName', 'companyName'],
  },
  access: {
    create: authenticated,
    read: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  hooks: { beforeChange: [trackCompletion] },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          label: '문의 유형',
          type: 'select',
          required: true,
          defaultValue: 'personal',
          options: [
            { label: '개인', value: 'personal' },
            { label: '기업·기관', value: 'business' },
          ],
        },
        {
          name: 'status',
          label: '처리 상태',
          type: 'select',
          required: true,
          defaultValue: 'received',
          index: true,
          options: [...INQUIRY_STATUSES],
        },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: '고객 정보',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'name', label: '이름', type: 'text', required: true },
                { name: 'phone', label: '연락처', type: 'text', required: true, index: true },
                { name: 'region', label: '지역', type: 'text' },
              ],
            },
            {
              name: 'business',
              label: '기업·기관 정보',
              type: 'group',
              admin: { condition: (data) => data?.type === 'business' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'companyName', label: '회사·기관명', type: 'text' },
                    { name: 'quantity', label: '예상 수량(대)', type: 'number', min: 1 },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'needTaxInvoice', label: '세금계산서 필요', type: 'checkbox' },
                    { name: 'needErasureCert', label: '데이터 삭제 확인서 필요', type: 'checkbox' },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: '제품 정보',
          fields: [
            { name: 'modelName', label: '모델명', type: 'text' },
            { name: 'condition', label: '제품 상태 (파손·배터리·화면)', type: 'textarea' },
            { name: 'accessories', label: '구성품 (충전기·박스)', type: 'text' },
            { name: 'preferredMethod', label: '희망 매입 방식', type: 'text' },
            {
              name: 'photos',
              label: '제품 사진',
              type: 'upload',
              relationTo: 'inquiry-photos',
              hasMany: true,
              maxRows: 10,
            },
            { name: 'message', label: '추가 문의', type: 'textarea' },
          ],
        },
        {
          label: '관리자 메모',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'estimatedPrice', label: '예상 견적(원)', type: 'number', min: 0 },
                { name: 'finalPrice', label: '최종 매입가(원)', type: 'number', min: 0 },
              ],
            },
            { name: 'adminMemo', label: '메모', type: 'textarea' },
          ],
        },
        {
          label: '동의 기록',
          fields: [
            {
              name: 'consent',
              type: 'group',
              label: false,
              admin: { readOnly: true },
              fields: [
                { name: 'requiredAgreed', label: '필수 항목 동의', type: 'checkbox' },
                { name: 'optionalAgreed', label: '선택 항목 동의', type: 'checkbox' },
                { name: 'agreedAt', label: '동의 일시', type: 'date', admin: { date: { pickerAppearance: 'dayAndTime' } } },
                { name: 'textSnapshot', label: '동의 당시 문구', type: 'textarea' },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'completedAt',
      label: '처리 완료 일시',
      type: 'date',
      index: true,
      admin: {
        position: 'sidebar',
        readOnly: true,
        description: '입금 완료·취소·반송이 되면 자동 기록돼요. 3개월 뒤 문의와 사진이 자동 삭제돼요.',
        date: { pickerAppearance: 'dayAndTime' },
      },
    },
  ],
}
