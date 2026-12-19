import Link from 'next/link'

import { cn } from './cn'

type Variant = 'primary' | 'dark' | 'outline' | 'ghost-light' | 'kakao'
type Size = 'md' | 'lg'

const variants: Record<Variant, string> = {
  primary: 'btn-primary',
  dark: 'btn-dark',
  outline: 'btn-outline',
  'ghost-light': 'btn-ghost-light',
  kakao: 'btn-kakao',
}

type Props = {
  href: string
  variant?: Variant
  size?: Size
  className?: string
  children: React.ReactNode
  /** 외부 주소(카카오톡 채널 등)는 새 창으로 */
  external?: boolean
}

/** 링크 버튼 — 모양은 styles.css의 .btn 규칙과 같아요 */
export function ButtonLink({ href, variant = 'primary', size = 'md', className, children, external }: Props) {
  const cls = cn('btn', variants[variant], size === 'lg' && 'btn-lg', className)
  if (external || href.startsWith('tel:') || href.startsWith('http')) {
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  )
}
