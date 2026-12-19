import Link from 'next/link'

import { cn } from './ui/cn'

type Crumb = { label: string; href?: string }

type Props = {
  title: string
  description?: string
  /**
   * light: 왼쪽 정렬 + 목차 탭 (기본)
   * center(=dark): 가운데 정렬, 검색창 등을 아래에 둘 때
   * photo: 사진 위 글자 (사진 없으면 진한 남색 바탕)
   */
  variant?: 'light' | 'center' | 'dark' | 'photo'
  crumbs?: Crumb[]
  tabs?: { label: string; href: string }[]
  imageUrl?: string | null
  children?: React.ReactNode
}

/** 서브 페이지 첫 화면 — 모든 서브 페이지가 이 틀을 써서 같은 레이아웃을 가져요 */
export function PageHead({ title, description, variant = 'light', crumbs, tabs, imageUrl, children }: Props) {
  const trail: Crumb[] = crumbs ?? [{ label: '홈', href: '/' }, { label: title }]
  const v = variant === 'dark' ? 'center' : variant
  const onPhoto = v === 'photo'

  return (
    <section
      data-header-tone={onPhoto ? 'dark' : undefined}
      className={cn(
        'relative isolate -mt-20 overflow-hidden md:-mt-24',
        onPhoto ? 'bg-ink-950 text-white' : 'border-b border-line bg-mist',
      )}
    >
      {onPhoto ? (
        <>
          {imageUrl && (
            // 관리자 화면에서 바꾸는 사진이라 크기가 정해져 있지 않아 일반 img를 써요
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imageUrl} alt="" className="absolute inset-0 -z-10 size-full object-cover" />
          )}
          <div className="absolute inset-0 -z-10 bg-ink-950/70" />
        </>
      ) : null}

      <div
        className={cn(
          'container-site pt-32 md:pt-44',
          tabs && tabs.length > 0 ? 'pb-0' : 'pb-14 md:pb-20',
          v === 'center' && 'flex flex-col items-center text-center',
          onPhoto && 'flex min-h-[30rem] flex-col justify-center',
        )}
      >
        <nav aria-label="현재 위치" className={cn('mb-4 text-sm', onPhoto ? 'text-white/70' : 'text-ink-500')}>
          {trail.map((c, i) => (
            <span key={`${c.label}-${i}`}>
              {i > 0 && <span className="mx-1.5">›</span>}
              {i === trail.length - 1 ? (
                <strong className={onPhoto ? 'text-white' : 'text-ink-950'}>{c.label}</strong>
              ) : c.href ? (
                <Link href={c.href} className="text-inherit no-underline hover:underline">
                  {c.label}
                </Link>
              ) : (
                c.label
              )}
            </span>
          ))}
        </nav>
        <h1 className={cn('m-0 text-4xl md:text-5xl lg:text-6xl', onPhoto && 'text-white')}>{title}</h1>
        {description && (
          <p className={cn('mt-4 mb-0 max-w-2xl text-lg md:text-xl', onPhoto ? 'text-white/80' : 'text-ink-500')}>{description}</p>
        )}
        {children && <div className={cn('mt-8 w-full', v === 'center' && 'max-w-2xl')}>{children}</div>}

        {tabs && tabs.length > 0 && (
          <nav aria-label={`${title} 목차`} className="-mx-1 mt-10 flex gap-1 overflow-x-auto pb-6 md:mt-14">
            {tabs.map((t) => (
              <a
                key={t.href}
                href={t.href}
                className="shrink-0 rounded-full border border-line bg-white px-5 py-2.5 text-base font-semibold text-ink-900 no-underline hover:border-ink-950"
              >
                {t.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </section>
  )
}

/**
 * 서브 페이지 본문 틀 — 첫 화면과 본문 사이, 본문과 하단 사이에 같은 여백을 둬요.
 * 안쪽 첫·마지막 구역의 자체 여백은 겹치지 않게 없애요.
 */
export function PageBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('container-site py-16 md:py-24 [&>:first-child]:pt-0 [&>:last-child]:pb-0', className)}>
      {children}
    </div>
  )
}

/** 디자인·콘텐츠가 확정되기 전 자리 표시 */
export function Placeholder({ children }: { children: React.ReactNode }) {
  return <div className="placeholder">{children}</div>
}
