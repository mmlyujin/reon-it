import Link from 'next/link'

import { PowerGraphic } from '@/components/PowerGraphic'
import type { Media } from '@/payload-types'
import { getLatestReviews, getSiteSettings } from '@/lib/payload'

/*
 * 홈 (B안 · Power ON). 문구는 클라이언트 체크리스트 답변 기반 초안이에요.
 */
const STEPS = [
  { title: '사진 찍어 보내기', text: '모델명과 사진만 있으면 돼요. 신청서·카톡·전화 모두 가능해요.' },
  { title: '예상 견적 → 검수', text: '출장·택배·방문·퀵으로 받고, 제품 상태를 꼼꼼히 확인해요.' },
  { title: '동의하면 당일 입금', text: '최종 금액에 동의하셔야 확정돼요. 동의하지 않으면 반송해 드려요.' },
]

const ITEMS = ['노트북', '맥북', '태블릿·아이패드', '데스크톱', '모니터', '그래픽카드', 'RAM·SSD']

const BIZ = [
  { title: '일괄 매입', text: '사무실 이전·장비 교체로 생긴 노트북, 데스크톱, 모니터를 한 번에.' },
  { title: '증빙 처리', text: '거래 유형에 맞게 세금계산서와 관련 증빙을 지원해요.' },
  { title: '데이터 삭제 확인서', text: '실제 삭제 작업을 한 제품에 한해 발급해요.' },
]

const formatDate = (iso?: string | null) => {
  if (!iso) return ''
  const d = new Date(iso)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}

export default async function HomePage() {
  const [settings, reviews] = await Promise.all([getSiteSettings(), getLatestReviews(4)])
  const tel = settings.phone?.replace(/[^0-9]/g, '')
  const homeImage = typeof settings.homeImage === 'object' ? (settings.homeImage as Media | null) : null

  return (
    <>
      <section className="home-hero">
        <PowerGraphic />
        <div className="container home-hero__inner">
          <div className="home-hero__copy">
            <p className="eyebrow eyebrow--neon" style={{ margin: 0, letterSpacing: '0.06em' }}>
              RE:ON — 다시 켜다
            </p>
            <h1>
              멈춘 노트북에
              <br />
              다시 전원을.
            </h1>
            <p className="home-hero__lead">
              서랍 속 노트북·태블릿·데스크톱, 고장 난 제품까지. 리온IT가 제값에 매입해요.
            </p>
            <div className="actions">
              <Link href="/inquiry" className="btn btn-neon btn-lg">
                무료 견적 받기
              </Link>
              <Link href="/prices" className="btn btn-ghost-light btn-lg">
                매입 시세 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="quick-search">
        <div className="container">
          <div className="quick-search__card">
            <div className="quick-search__head">
              <h2>예상 매입가 바로 확인</h2>
              <p>모델명 일부만 입력해도 돼요</p>
            </div>
            <form className="search-form" action="/prices" method="get" role="search">
              <label htmlFor="home-search" className="sr-only">
                모델명 검색
              </label>
              <input id="home-search" name="q" type="search" placeholder="예: 그램 15, 맥북 에어" autoComplete="off" />
              <button type="submit" className="btn btn-primary">
                시세 검색
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="reveal" style={{ textAlign: 'center', margin: '0 0 48px' }}>
            세 단계면 끝나요
          </h2>
          <ol className="big-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className="num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container split">
          <div className="split__text reveal">
            <h2>
              브랜드·연식 상관없이
              <br />
              무엇이든 물어보세요
            </h2>
            <p>고장·파손 제품도 상태에 따라 따로 견적을 드려요.</p>
            <ul className="chips">
              {ITEMS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className={`home-photo reveal${homeImage?.url ? '' : ' home-photo--empty'}`}>
            {homeImage?.url ? (
              // 관리자 화면 '사이트 설정 > 페이지 사진'에서 바꾸는 사진
              // eslint-disable-next-line @next/next/no-img-element
              <img src={homeImage.sizes?.card?.url || homeImage.url} alt={homeImage.alt || '리온IT 매입 제품'} />
            ) : (
              <PowerGraphic />
            )}
          </div>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container biz-grid">
          <div className="reveal">
            <h2>
              기업·기관
              <br />
              대량 매입
            </h2>
            <Link href="/business" className="btn btn-primary">
              기업 매입 문의
            </Link>
          </div>
          {BIZ.map((b, i) => (
            <div key={b.title} className="reveal" style={{ transitionDelay: `${(i + 1) * 0.08}s` }}>
              <strong>{b.title}</strong>
              <p>{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head reveal">
              <h2>실제 매입 사례</h2>
              <Link href="/reviews" style={{ fontWeight: 700 }}>
                전체 보기 →
              </Link>
            </div>
            <ul className="review-grid">
              {reviews.map((r, i) => {
                const thumb = typeof r.thumbnail === 'object' ? (r.thumbnail as Media) : null
                return (
                  <li key={r.id} className="review-card reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
                    <Link href="/reviews">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={thumb?.sizes?.card?.url || thumb?.url || ''} alt={thumb?.alt || r.title} loading="lazy" />
                      <p className="meta">
                        {formatDate(r.tradeDate)}
                        {r.region ? ` · ${r.region}` : ''}
                      </p>
                      <h3>{r.title}</h3>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="cta-band">
        <div className="container">
          <div className="cta-band__copy reveal">
            <span className="cta-band__ring" aria-hidden="true" />
            <div>
              <h2>지금 견적, 다시 ON.</h2>
              <p>
                {settings.contactHours || '24시간 문의 가능'}
                {settings.phone ? ` · ${settings.phone}` : ''}
              </p>
            </div>
          </div>
          <div className="actions">
            <Link href="/inquiry" className="btn btn-neon btn-lg">
              무료 견적 받기
            </Link>
            {settings.kakaoChannelUrl ? (
              <a href={settings.kakaoChannelUrl} className="btn btn-kakao btn-lg" target="_blank" rel="noopener noreferrer">
                카톡 상담
              </a>
            ) : tel ? (
              <a href={`tel:${tel}`} className="btn btn-ghost-light btn-lg">
                전화 상담
              </a>
            ) : null}
          </div>
        </div>
      </section>
    </>
  )
}
