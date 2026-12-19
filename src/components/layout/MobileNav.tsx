'use client'

import { Drawer } from '@base-ui/react/drawer'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import type { MenuItem } from './HeaderNav'

type Props = {
  items: MenuItem[]
  cta?: { label: string; href: string } | null
  phone?: string | null
}

/** 모바일 메뉴 (Base UI Drawer) — 오른쪽에서 밀려 나오고, 밀어서 닫을 수 있어요 */
export function MobileNav({ items, cta, phone }: Props) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const tel = phone?.replace(/[^0-9]/g, '')

  // 다른 페이지로 이동하면 닫아요 (뒤로 가기 포함)
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  return (
    <Drawer.Root open={open} onOpenChange={setOpen} swipeDirection="right">
      <Drawer.Trigger
        aria-label="메뉴 열기"
        className="flex size-12 items-center justify-center rounded-full border border-line bg-white text-ink-950 lg:hidden"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Backdrop className="fixed inset-0 z-50 bg-ink-950/40 opacity-[calc(1-var(--drawer-swipe-progress))] transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Drawer.Viewport className="fixed inset-0 z-50 flex justify-end">
          <Drawer.Popup className="flex h-full w-[min(22rem,88vw)] flex-col overflow-y-auto bg-white p-6 shadow-float outline-none [transform:translateX(var(--drawer-swipe-movement-x))] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] data-ending-style:[transform:translateX(100%)] data-starting-style:[transform:translateX(100%)]">
            <div className="mb-6 flex items-center justify-between">
              <Drawer.Title className="m-0 text-lg font-bold text-ink-950">메뉴</Drawer.Title>
              <Drawer.Close
                aria-label="메뉴 닫기"
                className="flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink-950"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </Drawer.Close>
            </div>
            <nav aria-label="모바일 메뉴" className="flex-1">
              <ul className="m-0 list-none p-0">
                {items.map((item) => (
                  <li key={item.href} className="border-b border-line py-2">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block py-2.5 text-xl font-bold text-ink-950 no-underline"
                    >
                      {item.label}
                    </Link>
                    {item.children && item.children.length > 0 && (
                      <ul className="m-0 mb-2 list-none p-0">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={() => setOpen(false)}
                              className="block py-2 pl-3 text-base text-ink-700 no-underline"
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-6 grid gap-2.5">
              {cta && (
                <Link href={cta.href} onClick={() => setOpen(false)} className="btn btn-primary btn-lg w-full">
                  {cta.label}
                </Link>
              )}
              {tel && (
                <a href={`tel:${tel}`} className="btn btn-outline btn-lg w-full">
                  전화 {phone}
                </a>
              )}
            </div>
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
