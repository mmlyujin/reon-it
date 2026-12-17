import type { GlobalConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { validateHref } from '../fields/link'
import { revalidateSite } from '../hooks/revalidateSite'

/**
 * 사이트 전체 설정 — 로고, 연락처, 사업자 정보, 퀵메뉴, 실적 수치, 배너, 검색 노출.
 * 공개 정보만 담아요 (비밀번호·API 키는 절대 넣지 않기).
 */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: '사이트 설정',
  admin: { group: '설정' },
  access: { read: anyone, update: authenticated },
  hooks: { afterChange: [revalidateSite] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: '기본 정보',
          fields: [
            { name: 'siteName', label: '사이트 이름', type: 'text', defaultValue: '리온IT', required: true },
            {
              name: 'logo',
              label: '로고 (어두운 바탕용)',
              type: 'upload',
              relationTo: 'media',
              admin: { description: '상단·하단이 어두운 바탕이라 밝은 글자 로고를 올려주세요. 비우면 기본 로고를 써요.' },
            },
            {
              type: 'row',
              fields: [
                { name: 'phone', label: '대표 전화번호', type: 'text', defaultValue: '010-2392-2216' },
                { name: 'contactHours', label: '상담 가능 시간', type: 'text', defaultValue: '24시간 문의 가능' },
              ],
            },
            { name: 'kakaoChannelUrl', label: '카카오톡 채널 주소', type: 'text', validate: validateHref },
            { name: 'visitHours', label: '매장 방문 운영시간', type: 'text', defaultValue: '평일 오전 10시 ~ 오후 7시 (사전 예약)' },
          ],
        },
        {
          label: '사업자 정보',
          fields: [
            {
              name: 'company',
              type: 'group',
              label: false,
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'name', label: '상호', type: 'text', defaultValue: '리온IT' },
                    { name: 'ceo', label: '대표자', type: 'text', defaultValue: '국창환' },
                    { name: 'bizNumber', label: '사업자등록번호', type: 'text' },
                  ],
                },
                { name: 'address', label: '주소', type: 'text' },
                {
                  type: 'row',
                  fields: [
                    { name: 'privacyOfficer', label: '개인정보보호책임자', type: 'text', defaultValue: '국창환' },
                    { name: 'email', label: '이메일', type: 'email' },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: '퀵메뉴',
          fields: [
            {
              name: 'quickMenu',
              label: '화면에 항상 떠 있는 버튼',
              type: 'select',
              hasMany: true,
              defaultValue: ['kakao', 'phone', 'inquiry'],
              options: [
                { label: '카카오톡 상담', value: 'kakao' },
                { label: '전화 상담', value: 'phone' },
                { label: '매입 견적 신청', value: 'inquiry' },
                { label: '매입 시세', value: 'price' },
              ],
            },
          ],
        },
        {
          label: '실적 수치',
          fields: [
            {
              name: 'stats',
              type: 'group',
              label: false,
              fields: [
                {
                  name: 'show',
                  label: '사이트에 실적 수치 표시',
                  type: 'checkbox',
                  defaultValue: false,
                  admin: { description: '실제 수치가 쌓인 뒤에 켜주세요.' },
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'totalUnits', label: '누적 매입 대수', type: 'number', min: 0, defaultValue: 0 },
                    { name: 'totalDeals', label: '누적 매입 건수', type: 'number', min: 0, defaultValue: 0 },
                    { name: 'businessDeals', label: '기업 매입 건수', type: 'number', min: 0, defaultValue: 0 },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: '페이지 사진',
          fields: [
            {
              name: 'homeImage',
              label: '홈 · 매입 품목 옆 사진',
              type: 'upload',
              relationTo: 'media',
              admin: { description: '실제 재고·검수 사진을 추천해요. 비우면 전원 버튼 그래픽이 보여요.' },
            },
            {
              name: 'businessHeroImage',
              label: '기업·기관 매입 첫 화면 사진',
              type: 'upload',
              relationTo: 'media',
              admin: { description: '대량 매입 현장 사진을 추천해요. 비우면 어두운 바탕만 보여요.' },
            },
          ],
        },
        {
          label: '메인 배너',
          fields: [
            {
              name: 'banners',
              label: '배너',
              type: 'array',
              maxRows: 5,
              fields: [
                { name: 'title', label: '제목', type: 'text', required: true },
                { name: 'subtitle', label: '부제목', type: 'text' },
                { name: 'image', label: '이미지', type: 'upload', relationTo: 'media' },
                { name: 'linkLabel', label: '버튼 문구', type: 'text' },
                { name: 'linkUrl', label: '버튼 링크', type: 'text', validate: validateHref },
              ],
            },
          ],
        },
        {
          label: '검색 노출·통계',
          fields: [
            { name: 'defaultTitle', label: '기본 검색 제목', type: 'text', defaultValue: '리온IT | 중고 노트북·IT기기 매입' },
            { name: 'defaultDescription', label: '기본 검색 설명', type: 'textarea', maxLength: 160 },
            { name: 'ogImage', label: '공유 미리보기 이미지', type: 'upload', relationTo: 'media' },
            {
              type: 'row',
              fields: [
                { name: 'gaMeasurementId', label: '구글 애널리틱스 측정 ID', type: 'text', admin: { description: '예: G-XXXXXXX' } },
                { name: 'naverAnalyticsId', label: '네이버 애널리틱스 ID', type: 'text' },
                { name: 'naverSiteVerification', label: '네이버 서치어드바이저 인증 코드', type: 'text' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
