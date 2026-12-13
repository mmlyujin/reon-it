'use client'

import Link from 'next/link'
import { useEffect, useId, useRef, useState } from 'react'

import { FIELD_LABELS, formatPhoneInput, LIMITS, type ConfigurableField, type InquiryFormRules } from '@/lib/inquiry/rules'

import { compressImage, UnsupportedImageError } from './compressImage'

type Props = {
  rules: InquiryFormRules
  defaultType?: 'personal' | 'business'
  defaultModel?: string
  /** 기업 매입 페이지처럼 유형을 고정할 때 */
  lockType?: boolean
  kakaoUrl?: string | null
}

type Photo = { id: string; file: File; preview: string }

const TEXT_OPTIONAL_FIELDS: ConfigurableField[] = ['region', 'modelName', 'condition', 'accessories', 'message']

export function InquiryForm({ rules, defaultType = 'personal', defaultModel = '', lockType = false, kakaoUrl }: Props) {
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [type, setType] = useState<'personal' | 'business'>(defaultType)
  const [phone, setPhone] = useState('')
  const [photos, setPhotos] = useState<Photo[]>([])
  const [photoBusy, setPhotoBusy] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [alert, setAlert] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState<string | null>(null)
  const startedAt = useRef(0)

  useEffect(() => {
    startedAt.current = Date.now()
  }, [])

  // 미리보기 주소 정리
  useEffect(() => () => photos.forEach((p) => URL.revokeObjectURL(p.preview)), [photos])

  const show = (f: ConfigurableField) => rules[f] !== 'hidden'
  const isReq = (f: ConfigurableField) => rules[f] === 'required'
  const id = (name: string) => `${uid}-${name}`

  const label = (name: string, text: string, required: boolean) => (
    <label htmlFor={id(name)}>
      {text}
      {required ? <span className="req">(필수)</span> : <span className="opt">(선택)</span>}
    </label>
  )

  const errorText = (name: string) =>
    errors[name] ? (
      <p className="error" id={`${id(name)}-error`} role="alert">
        {errors[name]}
      </p>
    ) : null

  const invalidProps = (name: string) =>
    errors[name] ? { 'aria-invalid': true as const, 'aria-describedby': `${id(name)}-error` } : {}

  async function onPickPhotos(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    e.target.value = ''
    if (files.length === 0) return
    const room = rules.maxPhotos - photos.length
    if (room <= 0) {
      setErrors((prev) => ({ ...prev, photos: `사진은 최대 ${rules.maxPhotos}장까지 올릴 수 있어요.` }))
      return
    }
    setPhotoBusy(true)
    const next: Photo[] = []
    let failed = 0
    for (const file of files.slice(0, room)) {
      try {
        const small = await compressImage(file)
        next.push({ id: crypto.randomUUID(), file: small, preview: URL.createObjectURL(small) })
      } catch (err) {
        if (err instanceof UnsupportedImageError) failed++
      }
    }
    setPhotos((prev) => [...prev, ...next])
    setPhotoBusy(false)
    setErrors((prev) => {
      const rest = { ...prev }
      delete rest.photos
      if (failed > 0) {
        rest.photos = `사진 ${failed}장을 열 수 없었어요. 아이폰 사진이라면 카메라 설정 > 포맷에서 "높은 호환성"을 고른 뒤 다시 찍거나, 다른 사진을 골라 주세요.`
      } else if (files.length > room) {
        rest.photos = `사진은 최대 ${rules.maxPhotos}장까지만 올라가요.`
      }
      return rest
    })
  }

  function removePhoto(pid: string) {
    setPhotos((prev) => prev.filter((p) => p.id !== pid))
  }

  function focusFirstError(errs: Record<string, string>) {
    const first = Object.keys(errs)[0]
    if (!first) return
    const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)
    el?.focus()
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (submitting || photoBusy) return
    setAlert('')

    const fd = new FormData(e.currentTarget)
    fd.set('type', type)
    fd.set('phone', phone)
    fd.set('startedAt', String(startedAt.current))
    fd.set('consentRequired', fd.get('consentRequired') === 'on' ? 'true' : 'false')
    fd.set('consentOptional', fd.get('consentOptional') === 'on' ? 'true' : 'false')
    fd.set('needTaxInvoice', fd.get('needTaxInvoice') === 'on' ? 'true' : 'false')
    fd.set('needErasureCert', fd.get('needErasureCert') === 'on' ? 'true' : 'false')
    fd.delete('photos')
    photos.forEach((p) => fd.append('photos', p.file, p.file.name))

    // 화면에서 먼저 확인 (서버에서도 똑같이 다시 검사해요)
    const errs: Record<string, string> = {}
    if (!String(fd.get('name') ?? '').trim()) errs.name = '이름을 입력해 주세요.'
    if (phone.replace(/\D/g, '').length < 9) errs.phone = '연락처를 정확히 입력해 주세요. 예: 010-1234-5678'
    if (type === 'business' && !String(fd.get('companyName') ?? '').trim()) errs.companyName = '회사·기관명을 입력해 주세요.'
    for (const f of TEXT_OPTIONAL_FIELDS) {
      if (isReq(f) && !String(fd.get(f) ?? '').trim()) errs[f] = `${FIELD_LABELS[f]}을(를) 입력해 주세요.`
    }
    if (isReq('preferredMethod') && !fd.get('preferredMethod')) errs.preferredMethod = '희망 매입 방식을 골라 주세요.'
    if (isReq('photos') && photos.length === 0) errs.photos = '제품 사진을 1장 이상 올려 주세요.'
    if (fd.get('consentRequired') !== 'true') errs.consentRequired = '개인정보 수집·이용(필수)에 동의해 주세요.'

    // 선택 항목을 적었는데 선택 동의를 안 했으면 알려줘요 (동의 없이는 저장하지 않으니까요)
    const filledOptional =
      TEXT_OPTIONAL_FIELDS.some((f) => rules[f] === 'optional' && String(fd.get(f) ?? '').trim()) ||
      (rules.photos === 'optional' && photos.length > 0) ||
      (rules.preferredMethod === 'optional' && Boolean(fd.get('preferredMethod')))
    if (filledOptional && fd.get('consentOptional') !== 'true') {
      errs.consentOptional = '선택 항목을 입력하셨어요. 선택 항목 동의에 체크하시거나, 선택 항목 내용을 지워 주세요.'
    }

    const total = photos.reduce((sum, p) => sum + p.file.size, 0)
    if (total > LIMITS.requestBytes - 200 * 1024) errs.photos = '사진 용량이 너무 커요. 사진 수를 줄여 주세요.'

    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      setAlert('입력 내용을 확인해 주세요.')
      focusFirstError(errs)
      return
    }

    setErrors({})
    setSubmitting(true)
    try {
      const res = await fetch('/inquiry/submit', { method: 'POST', body: fd })
      const body = (await res.json().catch(() => null)) as
        | { ok: true; message: string }
        | { ok: false; message: string; errors?: Record<string, string> }
        | null
      if (body?.ok) {
        setDone(body.message)
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      const serverErrs = body && !body.ok ? (body.errors ?? {}) : {}
      setErrors(serverErrs)
      setAlert(body?.message ?? '접수 중 문제가 생겼어요. 잠시 후 다시 시도하거나 전화로 문의해 주세요.')
      focusFirstError(serverErrs)
    } catch {
      setAlert('인터넷 연결을 확인한 뒤 다시 시도해 주세요.')
    } finally {
      setSubmitting(false)
    }
  }

  if (done) {
    return (
      <div className="form-done" role="status">
        <h2>신청이 접수되었어요</h2>
        <p>{done}</p>
        <div className="actions">
          <Link href="/" className="btn btn-outline">
            홈으로
          </Link>
          {kakaoUrl && (
            <a href={kakaoUrl} className="btn btn-kakao" target="_blank" rel="noopener noreferrer">
              카톡으로 바로 상담
            </a>
          )}
        </div>
      </div>
    )
  }

  return (
    <form ref={formRef} className="form" onSubmit={onSubmit} noValidate>
      {alert && (
        <p className="form-alert" role="alert">
          {alert}
        </p>
      )}

      {/* 자동 프로그램 차단용 — 사람에게는 보이지 않아요 */}
      <div className="hp-field" aria-hidden="true">
        <label htmlFor={id('website')}>홈페이지</label>
        <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {!lockType && (
        <fieldset>
          <legend>신청 유형</legend>
          <div className="choice-row" role="radiogroup">
            <label className="choice">
              <input type="radio" name="typeChoice" checked={type === 'personal'} onChange={() => setType('personal')} />
              개인
            </label>
            <label className="choice">
              <input type="radio" name="typeChoice" checked={type === 'business'} onChange={() => setType('business')} />
              기업·기관 (대량 매입)
            </label>
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend>연락받으실 정보</legend>
        <div className="field">
          {label('name', '이름', true)}
          <input id={id('name')} name="name" type="text" autoComplete="name" maxLength={LIMITS.name} {...invalidProps('name')} />
          {errorText('name')}
        </div>
        <div className="field">
          {label('phone', '연락처', true)}
          <input
            id={id('phone')}
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="010-1234-5678"
            value={phone}
            onChange={(e) => setPhone(formatPhoneInput(e.target.value))}
            {...invalidProps('phone')}
          />
          {errorText('phone')}
        </div>
        {type === 'business' && (
          <>
            <div className="field">
              {label('companyName', '회사·기관명', true)}
              <input id={id('companyName')} name="companyName" type="text" maxLength={LIMITS.companyName} {...invalidProps('companyName')} />
              {errorText('companyName')}
            </div>
            <div className="field">
              {label('quantity', '예상 수량(대)', false)}
              <input id={id('quantity')} name="quantity" type="number" inputMode="numeric" min={1} {...invalidProps('quantity')} />
              {errorText('quantity')}
            </div>
            <div className="choice-row">
              <label className="choice">
                <input type="checkbox" name="needTaxInvoice" />
                세금계산서 필요
              </label>
              <label className="choice">
                <input type="checkbox" name="needErasureCert" />
                데이터 삭제 확인서 필요
              </label>
            </div>
          </>
        )}
        {show('region') && (
          <div className="field">
            {label('region', '지역', isReq('region'))}
            <input id={id('region')} name="region" type="text" placeholder="예: 광주 광산구" maxLength={LIMITS.region} {...invalidProps('region')} />
            {errorText('region')}
          </div>
        )}
      </fieldset>

      <fieldset>
        <legend>제품 정보</legend>
        {show('modelName') && (
          <div className="field">
            {label('modelName', '모델명', isReq('modelName'))}
            <input
              id={id('modelName')}
              name="modelName"
              type="text"
              defaultValue={defaultModel}
              placeholder="예: LG 그램 15Z90R"
              maxLength={LIMITS.modelName}
              {...invalidProps('modelName')}
            />
            <p className="hint">모르시면 제조사와 대략적인 이름만 적어도 괜찮아요.</p>
            {errorText('modelName')}
          </div>
        )}
        {show('condition') && (
          <div className="field">
            {label('condition', '제품 상태', isReq('condition'))}
            <textarea
              id={id('condition')}
              name="condition"
              placeholder="예: 화면 깨짐 없음, 배터리 오래감, 키보드 1개 안 눌림"
              maxLength={LIMITS.condition}
              {...invalidProps('condition')}
            />
            {errorText('condition')}
          </div>
        )}
        {show('accessories') && (
          <div className="field">
            {label('accessories', '구성품', isReq('accessories'))}
            <input id={id('accessories')} name="accessories" type="text" placeholder="예: 충전기 있음, 박스 없음" maxLength={LIMITS.accessories} {...invalidProps('accessories')} />
            {errorText('accessories')}
          </div>
        )}
        {show('photos') && (
          <div className="field">
            <span className="label" id={id('photos-label')}>
              제품 사진 {isReq('photos') ? <span className="req">(필수)</span> : <span className="opt">(선택)</span>}
            </span>
            <p className="hint">
              앞면·뒷면·화면 켠 모습을 찍어 주시면 더 정확한 견적을 드릴 수 있어요. (최대 {rules.maxPhotos}장)
            </p>
            {photos.length > 0 && (
              <ul className="photo-list">
                {photos.map((p, i) => (
                  <li key={p.id}>
                    {/* 방금 고른 사진 미리보기 (아직 서버에 올리기 전) */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.preview} alt={`선택한 사진 ${i + 1}`} />
                    <button type="button" onClick={() => removePhoto(p.id)} aria-label={`사진 ${i + 1} 빼기`}>
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {photos.length < rules.maxPhotos && (
              <label className="btn btn-outline" htmlFor={id('photos')} style={{ justifySelf: 'start' }}>
                {photoBusy ? '사진 준비 중…' : '사진 추가하기'}
              </label>
            )}
            <input
              id={id('photos')}
              name="photos"
              type="file"
              accept="image/*"
              multiple
              onChange={onPickPhotos}
              aria-labelledby={id('photos-label')}
              style={{ position: 'absolute', width: 1, height: 1, opacity: 0 }}
            />
            {errorText('photos')}
          </div>
        )}
        {show('preferredMethod') && rules.methods.length > 0 && (
          <div className="field" role="radiogroup" aria-labelledby={id('preferredMethod-label')}>
            <span className="label" id={id('preferredMethod-label')}>
              희망 매입 방식 {isReq('preferredMethod') ? <span className="req">(필수)</span> : <span className="opt">(선택)</span>}
            </span>
            <div className="choice-row">
              {rules.methods.map((m) => (
                <label key={m} className="choice">
                  <input type="radio" name="preferredMethod" value={m} />
                  {m}
                </label>
              ))}
            </div>
            {errorText('preferredMethod')}
          </div>
        )}
        {show('message') && (
          <div className="field">
            {label('message', '추가 문의', isReq('message'))}
            <textarea id={id('message')} name="message" maxLength={LIMITS.message} {...invalidProps('message')} />
            {errorText('message')}
          </div>
        )}
      </fieldset>

      <fieldset className="consent">
        <legend>개인정보 수집·이용 동의</legend>
        <pre tabIndex={0}>{rules.consentText}</pre>
        <label className="choice">
          <input type="checkbox" name="consentRequired" {...invalidProps('consentRequired')} />
          <span>
            필수 항목 수집·이용에 동의합니다 <span className="req">(필수)</span>
          </span>
        </label>
        {errorText('consentRequired')}
        <label className="choice">
          <input type="checkbox" name="consentOptional" {...invalidProps('consentOptional')} />
          <span>
            선택 항목 수집·이용에 동의합니다 <span className="opt">(선택)</span>
          </span>
        </label>
        {errorText('consentOptional')}
      </fieldset>

      <button type="submit" className="btn btn-primary" disabled={submitting || photoBusy} style={{ minHeight: 60, fontSize: 20 }}>
        {submitting ? '접수하는 중…' : '견적 신청하기'}
      </button>
    </form>
  )
}
