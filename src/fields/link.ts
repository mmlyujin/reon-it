import type { TextField, TextFieldSingleValidation } from 'payload'

/**
 * 메뉴 링크 주소 검사.
 * 사이트 내부 주소(/로 시작), https 주소, 전화(tel:)만 허용해요.
 * javascript: 같은 주소로 스크립트가 실행되는 걸 막기 위해서예요.
 */
export const validateHref: TextFieldSingleValidation = (value) => {
  if (!value) return true
  const v = value.trim()
  if (v.startsWith('/') && !v.startsWith('//')) return true
  if (/^https:\/\/[^\s]+$/i.test(v)) return true
  if (/^tel:[0-9+\-]+$/i.test(v)) return true
  return '사이트 주소(/로 시작), https:// 주소, tel: 전화번호만 쓸 수 있어요.'
}

export const hrefField = (defaultValue?: string): TextField => ({
  name: 'href',
  label: '링크',
  defaultValue,
  type: 'text',
  required: true,
  validate: validateHref,
  admin: { description: '예: /prices, /purchase#process, https://pf.kakao.com/..., tel:01023922216' },
})
