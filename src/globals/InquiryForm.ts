import type { Field, GlobalConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { revalidateSite } from '../hooks/revalidateSite'

const usage = (name: string, label: string, defaultValue: 'required' | 'optional' | 'hidden'): Field => ({
  name,
  label,
  type: 'radio',
  defaultValue,
  admin: { layout: 'horizontal' },
  options: [
    { label: '필수', value: 'required' },
    { label: '선택', value: 'optional' },
    { label: '안 받음', value: 'hidden' },
  ],
})

/** 클라이언트가 체크리스트에 적어준 개인정보 동의 문구 (원문 그대로) */
const DEFAULT_CONSENT = `리온IT는 중고 IT기기 매입 상담 및 견적 안내를 위하여 다음과 같이 개인정보를 수집하고 이용합니다.

■ 필수 수집 항목
이름, 연락처

■ 선택 수집 항목
지역, 제품 정보, 제품 사진, 매입 희망 방식 및 추가 문의 내용에 포함된 개인정보

■ 개인정보 수집 및 이용 목적
매입 상담, 견적 안내, 고객 연락, 거래 진행 및 문의 처리

■ 개인정보 보유 및 이용 기간
상담 및 문의 처리 완료 후 3개월까지 보관하며, 보유기간 경과 후 파기합니다. 단, 관련 법령에 따라 보관이 필요한 정보는 해당 법령에서 정한 기간 동안 보관합니다.

■ 동의 거부 권리 및 불이익
고객은 개인정보 수집 및 이용에 대한 동의를 거부할 권리가 있습니다. 다만 필수 정보의 수집에 동의하지 않을 경우 매입 상담 및 견적 안내가 제한될 수 있습니다. 선택 정보의 수집에 동의하지 않아도 상담 신청이 가능합니다.`

/**
 * 견적 신청 폼 설정 — 항목별 필수/선택/안 받음, 매입 방식 선택지, 동의 문구.
 * 이름·연락처는 항상 필수라 여기서 끄지 않아요.
 */
export const InquiryForm: GlobalConfig = {
  slug: 'inquiry-form',
  label: '견적 신청 폼 설정',
  admin: {
    group: '설정',
    description:
      '⚠️ 항목의 필수/선택을 바꾸면 아래 개인정보 동의 문구의 "필수 수집 항목"도 같이 고쳐주세요.',
  },
  access: { read: anyone, update: authenticated },
  hooks: { afterChange: [revalidateSite] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: '항목 설정',
          fields: [
            usage('region', '지역', 'required'),
            usage('modelName', '모델명', 'required'),
            usage('condition', '제품 상태', 'optional'),
            usage('accessories', '구성품', 'optional'),
            usage('photos', '사진 첨부', 'optional'),
            usage('preferredMethod', '희망 매입 방식', 'required'),
            usage('message', '추가 문의', 'optional'),
            {
              name: 'maxPhotos',
              label: '사진 최대 장수',
              type: 'number',
              min: 1,
              max: 10,
              defaultValue: 10,
            },
          ],
        },
        {
          label: '매입 방식 선택지',
          fields: [
            {
              name: 'methods',
              label: '희망 매입 방식',
              type: 'array',
              minRows: 1,
              defaultValue: [
                { label: '상담 후 결정' },
                { label: '택배 매입' },
                { label: '퀵 매입' },
                { label: '출장 매입' },
                { label: '매장 방문 매입' },
              ],
              fields: [{ name: 'label', label: '선택지', type: 'text', required: true }],
            },
          ],
        },
        {
          label: '동의 문구·완료 안내',
          fields: [
            {
              name: 'consentText',
              label: '개인정보 수집·이용 동의 문구',
              type: 'textarea',
              required: true,
              defaultValue: DEFAULT_CONSENT,
              admin: { rows: 18 },
            },
            {
              name: 'completionMessage',
              label: '신청 완료 후 안내 문구',
              type: 'textarea',
              defaultValue:
                '견적 신청이 접수되었습니다.\n담당자가 확인 후 남겨주신 연락처로 빠르게 연락드리겠습니다.',
            },
          ],
        },
      ],
    },
  ],
}
