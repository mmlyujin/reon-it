import { cn } from './cn'

type SectionProps = {
  id?: string
  /** 바탕: 흰색 / 하늘빛 */
  tone?: 'white' | 'mist'
  /** 위아래 여백: 기본 / 좁게 */
  space?: 'md' | 'sm' | 'none'
  className?: string
  children: React.ReactNode
  'aria-labelledby'?: string
}

/** 페이지의 한 구역. 안쪽은 항상 1280px 폭(container-site)에 맞춰요 */
export function Section({ id, tone = 'white', space = 'md', className, children, ...rest }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        tone === 'mist' && 'bg-mist',
        space === 'md' && 'py-16 md:py-24',
        space === 'sm' && 'py-10 md:py-14',
        className,
      )}
      {...rest}
    >
      <div className="container-site">{children}</div>
    </section>
  )
}

type HeaderProps = {
  id?: string
  eyebrow?: string
  title: React.ReactNode
  description?: React.ReactNode
  /** 오른쪽 '전체 보기' 같은 링크 */
  action?: React.ReactNode
  align?: 'left' | 'center'
  className?: string
}

/** 구역 머리: 작은 제목 + 큰 제목 + 설명, 오른쪽에 링크 */
export function SectionHeader({ id, eyebrow, title, description, action, align = 'left', className }: HeaderProps) {
  return (
    <div
      className={cn(
        'mb-8 flex flex-wrap items-end gap-4 md:mb-12',
        align === 'center' ? 'flex-col items-center text-center' : 'justify-between',
        className,
      )}
    >
      <div className={cn('max-w-3xl', align === 'center' && 'mx-auto')}>
        {eyebrow && <p className="mb-3 text-sm font-bold tracking-wide text-accent">{eyebrow}</p>}
        <h2 id={id} className="m-0 text-3xl md:text-4xl">
          {title}
        </h2>
        {description && <p className="mt-3 mb-0 text-lg text-ink-500">{description}</p>}
      </div>
      {action}
    </div>
  )
}

/** 1~4열 격자 — 휴대폰 1열(또는 2열)에서 넓은 화면으로 갈수록 늘어나요 */
export function Grid({
  cols = 3,
  mobileCols = 1,
  className,
  children,
  as: Tag = 'ul',
}: {
  cols?: 2 | 3 | 4
  mobileCols?: 1 | 2
  className?: string
  children: React.ReactNode
  as?: 'ul' | 'div'
}) {
  return (
    <Tag
      className={cn(
        'm-0 grid list-none gap-4 p-0 lg:gap-6',
        mobileCols === 2 ? 'grid-cols-2' : 'grid-cols-1',
        cols >= 2 && 'md:grid-cols-2',
        cols === 3 && 'lg:grid-cols-3',
        cols === 4 && 'lg:grid-cols-4',
        className,
      )}
    >
      {children}
    </Tag>
  )
}

/** 더 보기 링크 (→ 원형 화살표) */
export function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="group inline-flex items-center gap-2 text-base font-bold text-ink-950 no-underline">
      {children}
      <span className="flex size-8 items-center justify-center rounded-full bg-ink-950 text-white transition-transform group-hover:translate-x-0.5">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </span>
    </a>
  )
}
