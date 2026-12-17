import Link from 'next/link'

type Crumb = { label: string; href?: string }

type Props = {
  title: string
  description?: string
  /** light: 밝은 바탕(기본) · dark: 어두운 바탕 가운데 정렬 · photo: 사진 위 글자 */
  variant?: 'light' | 'dark' | 'photo'
  /** 홈 › … › 현재 페이지. 비우면 '홈 › 제목' */
  crumbs?: Crumb[]
  /** 밝은형 아래 목차 탭 */
  tabs?: { label: string; href: string }[]
  /** 사진형 배경 사진 주소 (없으면 어두운 바탕) */
  imageUrl?: string | null
  /** 제목 아래 추가 내용 (검색창, 버튼 등) */
  children?: React.ReactNode
}

/** 서브 페이지 첫 화면 — 페이지 성격에 따라 세 가지 모양 */
export function PageHead({ title, description, variant = 'light', crumbs, tabs, imageUrl, children }: Props) {
  const trail: Crumb[] = crumbs ?? [{ label: '홈', href: '/' }, { label: title }]
  const noTabs = variant === 'light' && (!tabs || tabs.length === 0)

  return (
    <section className={`hero-sub hero-sub--${variant}${noTabs ? ' hero-sub--notabs' : ''}`}>
      {variant === 'photo' && imageUrl && (
        // 관리자 화면에서 바꾸는 사진이라 크기가 정해져 있지 않아 일반 img를 써요
        // eslint-disable-next-line @next/next/no-img-element
        <img className="hero-sub__bg" src={imageUrl} alt="" />
      )}
      <div className="container">
        <p className="crumbs">
          {trail.map((c, i) => (
            <span key={`${c.label}-${i}`}>
              {i > 0 && ' › '}
              {i === trail.length - 1 ? <strong>{c.label}</strong> : c.href ? <Link href={c.href}>{c.label}</Link> : c.label}
            </span>
          ))}
        </p>
        <h1>{title}</h1>
        {description && <p className="hero-sub__desc">{description}</p>}
        {children}
        {variant === 'light' && tabs && tabs.length > 0 && (
          <nav className="hero-tabs" aria-label={`${title} 목차`}>
            {tabs.map((t) => (
              <a key={t.href} href={t.href}>
                {t.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </section>
  )
}

/** 디자인·콘텐츠가 확정되기 전 자리 표시 */
export function Placeholder({ children }: { children: React.ReactNode }) {
  return <div className="placeholder">{children}</div>
}
