import Link from 'next/link'

import { ButtonLink } from '@/components/ui/Button'
import { PowerOn } from '@/components/ui/PowerOn'
import {
  ArrowUpRight,
  BoltIcon,
  BoxIcon,
  BuildingIcon,
  CarIcon,
  ChatIcon,
  ChevronRight,
  ChipIcon,
  DesktopIcon,
  LaptopIcon,
  ShieldIcon,
  StoreIcon,
  TabletIcon,
} from '@/components/ui/Icons'
import { Grid, MoreLink, Section, SectionHeader } from '@/components/ui/Section'
import type { Media } from '@/payload-types'
import { getHomeFaqs, getLatestReviews, getSiteSettings } from '@/lib/payload'
import { FaqAccordion } from '@/components/home/FaqAccordion'

/*
 * 홈 — 문구는 클라이언트 체크리스트 답변 기반 초안이에요. (리온IT 검토 후 확정)
 * 기기 카드의 image는 실제 제품 사진을 받으면 /public/devices/ 경로로 넣어요.
 */
const DEVICES = [
  { title: '노트북 · 맥북', text: '삼성 · LG · 애플 · 그 외 브랜드', href: '/prices?type=laptop', Icon: LaptopIcon, image: undefined as string | undefined },
  { title: '태블릿 · 아이패드', text: '기종과 상태에 맞게 가격 확인', href: '/prices?type=tablet', Icon: TabletIcon, image: undefined },
  { title: '데스크톱 · 모니터', text: '사무실 정리도 한 번에', href: '/prices?type=desktop', Icon: DesktopIcon, image: undefined },
  { title: '부품', text: '그래픽카드 · RAM · SSD', href: '/prices?type=parts', Icon: ChipIcon, image: undefined },
]

const METHODS = [
  { title: '출장 매입', text: '지역·수량에 따라 직접 찾아가요', Icon: CarIcon },
  { title: '택배 매입', text: '전국 어디서나, 기본 택배비는 리온IT 부담', Icon: BoxIcon },
  { title: '방문 매입', text: '예약 후 매장에서 바로', Icon: StoreIcon },
  { title: '퀵 매입', text: '급할 때, 비용은 미리 협의', Icon: BoltIcon },
]

const STEPS = [
  { title: '사진 찍어 보내기', text: '모델명과 사진만 있으면 돼요. 신청서·카톡·전화 모두 가능해요.' },
  { title: '예상 견적 → 검수', text: '정한 방법으로 제품을 받고, 상태를 꼼꼼히 확인해요.' },
  { title: '동의하면 당일 입금', text: '최종 금액에 동의하셔야 확정돼요. 동의하지 않으면 반송해 드려요.' },
]

const LINKS = [
  { title: '기업·기관 대량 매입', text: '세금계산서와 데이터 삭제 확인서까지', href: '/business', Icon: BuildingIcon },
  { title: '데이터 삭제 안내', text: '개인정보가 남지 않도록 안전하게', href: '/purchase/data-erasure', Icon: ShieldIcon },
  { title: '자주 묻는 질문', text: '매입 전에 궁금한 점을 확인하세요', href: '/support/faq', Icon: ChatIcon },
]

/* 체크리스트 '고객에게 약속할 운영 원칙' 답변 */
const PROMISES = [
  { title: '실제 시세 기준', text: '중고 시장의 실제 시세를 바탕으로 합리적인 매입가를 정해요.' },
  { title: '투명한 감가 안내', text: '금액이 달라지면 이유를 자세히 설명하고, 필요하면 사진도 보내드려요.' },
  { title: '당일 정산', text: '검수 후 최종 금액에 동의하시면 당일 입금이 원칙이에요.' },
  { title: '안전한 데이터 처리', text: '개인정보와 데이터는 저장장치 종류에 맞는 방식으로 삭제해요.' },
  { title: '동의 없는 확정 없음', text: '고객 동의 없이 매입을 확정하지 않아요. 원하지 않으면 반송해 드려요.' },
]

/* 매입 브랜드 (상표 로고 대신 이름만 표시) */
const BRANDS = ['삼성', 'LG', 'Apple', 'Lenovo', 'HP', 'Dell', 'ASUS', 'MSI', '한성컴퓨터', 'GIGABYTE', 'Microsoft', 'Acer']

/* 관리자 화면에 FAQ가 아직 없을 때 보여줄 기본 질문 — 체크리스트 답변 기반 */
const DEFAULT_FAQS = [
  {
    q: '고장 나거나 파손된 제품도 매입하나요?',
    a: '네. 침수·고장 제품도 상태에 따라 따로 견적을 드려요.\n다만 분실·도난 의심 제품, 소유권 확인이 안 되는 제품, 계정·활성화 잠금을 풀 수 없는 제품, 안전상 위험이 있는 제품은 매입이 어려워요.',
  },
  {
    q: '검수 후 금액이 달라지면 어떻게 되나요?',
    a: '상담 때와 실제 상태가 다르면 감가 사유를 자세히 설명하고, 필요하면 사진도 보내드려요. 금액에 동의하지 않으시면 거래는 확정되지 않고 반송해 드려요.\n단순 변심이거나 처음 안내한 상태와 실제 상태가 다르면 반송 택배비는 고객 부담이며 점검비 1만 원이 있어요.',
  },
  { q: '입금은 언제 되나요?', a: '제품 검수 후 최종 매입가에 동의하시면 당일 입금이 원칙이에요.' },
  {
    q: '기기 안의 데이터는 어떻게 처리하나요?',
    a: '저장장치 종류에 맞는 방식으로 삭제해요. 기업·학교·관공서는 실제 삭제 작업을 한 제품에 한해 데이터 삭제 확인서를 발급해 드려요.',
  },
]

const formatDate = (iso?: string | null) => {
  if (!iso) return ''
  const d = new Date(iso)
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`
}

export default async function HomePage() {
  const [settings, reviews, cmsFaqs] = await Promise.all([getSiteSettings(), getLatestReviews(4), getHomeFaqs(4)])
  const faqs = cmsFaqs.length > 0 ? cmsFaqs.map((f) => ({ q: f.question, a: f.answer })) : DEFAULT_FAQS
  const tel = settings.phone?.replace(/[^0-9]/g, '')
  const homeImage = typeof settings.homeImage === 'object' ? (settings.homeImage as Media | null) : null

  return (
    <>
      {/* ───── 첫 화면 ─────
          화면 높이에 맞춰(노트북에서도 잘리지 않게) 글자와 전원 버튼을 좌우에 둬요 */}
      <section className="relative -mt-20 bg-white md:-mt-24">
        <div className="container-site grid min-h-[min(100svh,54rem)] items-center gap-10 pt-32 pb-32 md:pt-36 lg:grid-cols-[1.15fr_0.85fr] lg:pb-36">
          <div>
            <p className="anim-rise mb-5 text-sm font-bold tracking-[0.2em] text-accent" style={{ animationDelay: '0.05s' }}>
              RE:ON · 다시 켜다
            </p>
            <h1 className="m-0 text-5xl leading-[1.1] md:text-6xl xl:text-7xl">
              <span className="anim-rise block" style={{ animationDelay: '0.15s' }}>
                멈춘 노트북에
              </span>
              <span className="anim-wipe mt-3 inline-block rounded-full bg-ink-950 px-5 pt-1 pb-2 text-white md:px-8 md:pb-3" style={{ animationDelay: '0.45s' }}>
                다시 <span className="anim-text-on">전원</span>을.
              </span>
            </h1>
            <p className="anim-rise mt-7 mb-0 max-w-xl text-lg text-ink-700 md:text-xl" style={{ animationDelay: '0.75s' }}>
              서랍 속 노트북·태블릿·데스크톱, 고장 난 제품까지.
              <br className="hidden sm:block" /> 실제 시세 기준으로 리온IT가 제값에 매입해요.
            </p>
            <div className="anim-rise mt-9 flex flex-wrap gap-3" style={{ animationDelay: '0.95s' }}>
              <ButtonLink href="/inquiry" size="lg">
                무료 견적 받기
              </ButtonLink>
              <ButtonLink href="/prices" variant="outline" size="lg">
                매입 시세 보기
              </ButtonLink>
            </div>
          </div>
          <div className="hidden justify-center lg:flex">
            <PowerOn className="aspect-square w-full max-w-[min(26rem,48svh)]" />
          </div>
        </div>
      </section>

      {/* ───── 시세 바로 검색 (첫 화면에 걸쳐 떠 있는 카드) ───── */}
      <div className="relative z-10 -mt-20 md:-mt-24">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-5 rounded-card border border-line bg-white p-6 shadow-soft md:grid-cols-[auto_1fr] md:items-center md:gap-10 md:p-8">
            <div>
              <h2 className="m-0 text-2xl">예상 매입가 바로 확인</h2>
              <p className="mt-1 mb-0 text-base text-ink-500">모델명 일부만 입력해도 돼요</p>
            </div>
            <form className="search-form" action="/prices" method="get" role="search">
              <label htmlFor="home-search" className="sr-only">
                모델명 검색
              </label>
              <input id="home-search" name="q" type="search" placeholder="예: 그램 15, 맥북 에어" autoComplete="off" />
              <button type="submit" className="btn btn-dark">
                시세 검색
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ───── 어떤 기기를 파시나요? ───── */}
      <Section aria-labelledby="devices-title">
        <SectionHeader id="devices-title" title="어떤 기기를 파시나요?" action={<MoreLink href="/purchase#items">매입 품목 전체</MoreLink>} />
        <Grid cols={4} mobileCols={2}>
          {DEVICES.map(({ title, text, href, Icon, image }, i) => (
            <li key={title} className="reveal" style={{ transitionDelay: `${i * 0.06}s` }}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-card border border-line bg-white p-4 no-underline transition hover:-translate-y-1 hover:border-ink-950 md:p-6"
              >
                <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-mist">
                  {image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={image} alt="" className="max-h-[85%] w-auto object-contain" />
                  ) : (
                    <Icon className="size-20 text-accent md:size-24" />
                  )}
                </div>
                <div className="mt-4 flex items-end justify-between gap-2 md:mt-6">
                  <div>
                    <h3 className="m-0 text-lg md:text-xl">{title}</h3>
                    <p className="mt-1 mb-0 text-sm text-ink-500 md:text-base">{text}</p>
                  </div>
                  <ChevronRight className="mb-1 size-5 shrink-0 text-ink-400 transition group-hover:translate-x-0.5 group-hover:text-ink-950" />
                </div>
              </Link>
            </li>
          ))}
        </Grid>
        <p className="mt-8 mb-0 text-center">
          <Link href="/inquiry" className="inline-flex items-center gap-1 text-base font-bold text-ink-700 no-underline hover:text-ink-950">
            고장·파손 제품, 그 외 IT기기도 상담해 드려요 <ChevronRight className="size-4" />
          </Link>
        </p>
      </Section>

      {/* ───── 매입 브랜드 띠 (천천히 흐름) ───── */}
      <section aria-label="매입 브랜드" className="overflow-hidden border-y border-line py-6 md:py-8">
        <div className="flex w-max animate-[marquee_40s_linear_infinite] gap-12 pr-12 motion-reduce:animate-none md:gap-16 md:pr-16">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span key={`${b}-${i}`} aria-hidden={i >= BRANDS.length} className="text-2xl font-bold whitespace-nowrap text-ink-400 md:text-3xl">
              {b}
            </span>
          ))}
        </div>
      </section>

      {/* ───── 리온IT의 약속 ───── */}
      <Section aria-labelledby="promise-title">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="mb-3 text-sm font-bold tracking-wide text-accent">OUR PROMISE</p>
            <h2 id="promise-title" className="m-0 text-3xl md:text-5xl">
              리온IT가 지키는
              <br />
              다섯 가지 약속
            </h2>
            <p className="mt-5 mb-0 max-w-md text-lg text-ink-500">처음 파시는 분도 안심할 수 있도록, 모든 거래를 같은 원칙으로 진행해요.</p>
          </div>
          <ol className="m-0 list-none border-t border-ink-950 p-0">
            {PROMISES.map((p, i) => (
              <li key={p.title} className="reveal grid grid-cols-[3.5rem_1fr] gap-4 border-b border-line py-7 md:grid-cols-[5rem_1fr] md:py-9">
                <span className="text-3xl font-bold text-accent md:text-4xl">0{i + 1}</span>
                <div>
                  <h3 className="m-0 text-xl md:text-2xl">{p.title}</h3>
                  <p className="mt-2 mb-0 text-base text-ink-500 md:text-lg">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* ───── 매입 방식 + 절차 ───── */}
      <Section tone="mist" aria-labelledby="methods-title">
        <SectionHeader
          id="methods-title"
          eyebrow="HOW TO SELL"
          title="편한 방법으로 파세요"
          description="출장·택배·방문·퀵, 상황에 맞게 골라 주세요."
          action={<MoreLink href="/purchase#methods">매입 안내</MoreLink>}
        />
        <Grid cols={4} mobileCols={2}>
          {METHODS.map(({ title, text, Icon }, i) => (
            <li key={title} className="reveal rounded-card bg-white p-5 md:p-7" style={{ transitionDelay: `${i * 0.06}s` }}>
              <span className="flex size-16 items-center justify-center rounded-2xl bg-ice text-accent">
                <Icon className="size-10" />
              </span>
              <h3 className="mt-5 mb-1 text-lg md:text-xl">{title}</h3>
              <p className="m-0 text-sm text-ink-500 md:text-base">{text}</p>
            </li>
          ))}
        </Grid>

        <ol className="m-0 mt-10 grid list-none gap-4 p-0 md:mt-14 md:grid-cols-3 md:gap-6">
          {STEPS.map((s, i) => (
            <li key={s.title} className="reveal relative rounded-card border border-line bg-white p-6 md:p-8">
              <span className="text-5xl font-bold text-sky md:text-6xl">0{i + 1}</span>
              <h3 className="mt-3 mb-1">{s.title}</h3>
              <p className="m-0 text-base text-ink-500">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ───── 매입 품목 + 사진 ───── */}
      {homeImage?.url && (
        <Section>
          <div className="overflow-hidden rounded-card">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={homeImage.sizes?.hero?.url || homeImage.url} alt={homeImage.alt || '리온IT 매입 제품'} className="aspect-[21/9] w-full object-cover" />
          </div>
        </Section>
      )}

      {/* ───── 매입 후기 ───── */}
      {reviews.length > 0 && (
        <Section aria-labelledby="reviews-title">
          <SectionHeader id="reviews-title" eyebrow="REVIEWS" title="실제 매입 사례" action={<MoreLink href="/reviews">전체 보기</MoreLink>} />
          <Grid cols={4} mobileCols={2}>
            {reviews.map((r, i) => {
              const thumb = typeof r.thumbnail === 'object' ? (r.thumbnail as Media) : null
              return (
                <li key={r.id} className="reveal" style={{ transitionDelay: `${i * 0.06}s` }}>
                  <Link href="/reviews" className="group block no-underline">
                    <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-ice">
                      {thumb?.url && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={thumb.sizes?.card?.url || thumb.url} alt={thumb.alt || r.title} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                      )}
                    </div>
                    <p className="mt-3 mb-1 text-sm text-ink-500">
                      {formatDate(r.tradeDate)}
                      {r.region ? ` · ${r.region}` : ''}
                    </p>
                    <h3 className="m-0 text-lg text-ink-950">{r.title}</h3>
                  </Link>
                </li>
              )
            })}
          </Grid>
        </Section>
      )}

      {/* ───── 자주 묻는 질문 ───── */}
      <Section tone="mist" aria-labelledby="faq-title">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="mb-3 text-sm font-bold tracking-wide text-accent">FAQ</p>
            <h2 id="faq-title" className="m-0 text-3xl md:text-5xl">
              팔기 전에
              <br />
              궁금하신 점
            </h2>
            <div className="mt-8">
              <MoreLink href="/support/faq">질문 전체 보기</MoreLink>
            </div>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </Section>

      {/* ───── 바로가기 3칸 ───── */}
      <Section>
        <Grid cols={3}>
          {LINKS.map(({ title, text, href, Icon }) => (
            <li key={title} className="reveal">
              <Link
                href={href}
                className="group relative flex h-full flex-col overflow-hidden rounded-card bg-mist p-7 no-underline transition hover:bg-ice md:p-8"
              >
                <span className="absolute top-6 right-6 flex size-11 items-center justify-center rounded-full bg-accent text-white transition group-hover:rotate-45">
                  <ArrowUpRight className="size-5" />
                </span>
                <Icon className="size-14 text-accent" />
                <h3 className="mt-8 mb-1 text-xl text-ink-950 md:text-2xl">{title}</h3>
                <p className="m-0 text-base text-ink-500">{text}</p>
              </Link>
            </li>
          ))}
        </Grid>
      </Section>

      {/* ───── 상담 안내 ───── */}
      <section className="pb-16 md:pb-24">
        <div className="container-site">
          <div className="relative isolate overflow-hidden rounded-card bg-ink-950 px-6 py-12 text-white md:px-14 md:py-16">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="m-0 text-3xl text-white md:text-5xl">지금 견적, 다시 ON.</h2>
                <p className="mt-3 mb-0 text-lg text-white/70">
                  {settings.contactHours || '24시간 문의 가능'}
                  {settings.phone ? ` · ${settings.phone}` : ''}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href="/inquiry" size="lg">
                  무료 견적 받기
                </ButtonLink>
                {settings.kakaoChannelUrl ? (
                  <ButtonLink href={settings.kakaoChannelUrl} variant="kakao" size="lg" external>
                    카톡 상담
                  </ButtonLink>
                ) : tel ? (
                  <ButtonLink href={`tel:${tel}`} variant="ghost-light" size="lg">
                    전화 상담
                  </ButtonLink>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
