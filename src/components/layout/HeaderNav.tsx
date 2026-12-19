'use client'

import { NavigationMenu } from '@base-ui/react/navigation-menu'
import NextLink from 'next/link'
import { usePathname } from 'next/navigation'

import { cn } from '../ui/cn'

export type MenuItem = { label: string; href: string; children?: { label: string; href: string }[] }

const isActive = (pathname: string, href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href.split('#')[0]))

/**
 * PC 상단 메뉴 (Base UI Navigation Menu)
 * 하위 메뉴가 있는 항목은 마우스를 올리거나 키보드로 열면 아래로 펼쳐져요.
 */
export function HeaderNav({ items }: { items: MenuItem[] }) {
  const pathname = usePathname()
  const pill =
    'flex h-11 items-center gap-1 rounded-full px-5 text-base font-semibold text-ink-900 no-underline transition-colors hover:bg-ice data-popup-open:bg-ice'

  return (
    <NavigationMenu.Root className="hidden lg:block">
      <NavigationMenu.List className="flex items-center gap-0.5 rounded-full border border-line bg-white/90 p-1 shadow-soft backdrop-blur">
        {items.map((item) => {
          const active = isActive(pathname, item.href)
          if (!item.children?.length) {
            return (
              <NavigationMenu.Item key={item.href}>
                <NavigationMenu.Link
                  render={<NextLink href={item.href} />}
                  className={cn(pill, active && 'bg-ice text-accent-700')}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </NavigationMenu.Link>
              </NavigationMenu.Item>
            )
          }
          return (
            <NavigationMenu.Item key={item.href}>
              <NavigationMenu.Trigger className={cn(pill, 'cursor-pointer border-0 bg-transparent', active && 'bg-ice text-accent-700')}>
                {item.label}
                <NavigationMenu.Icon className="transition-transform duration-200 data-popup-open:rotate-180">
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M12 6H4l4 4.5z" />
                  </svg>
                </NavigationMenu.Icon>
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="w-max min-w-56 p-2 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0">
                <ul className="m-0 grid list-none gap-0.5 p-0">
                  <li>
                    <NavigationMenu.Link
                      render={<NextLink href={item.href} />}
                      className="block rounded-xl px-4 py-3 text-base font-bold text-ink-950 no-underline hover:bg-ice"
                    >
                      {item.label} 전체
                    </NavigationMenu.Link>
                  </li>
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <NavigationMenu.Link
                        render={<NextLink href={child.href} />}
                        className="block rounded-xl px-4 py-3 text-base text-ink-700 no-underline hover:bg-ice hover:text-ink-950"
                      >
                        {child.label}
                      </NavigationMenu.Link>
                    </li>
                  ))}
                </ul>
              </NavigationMenu.Content>
            </NavigationMenu.Item>
          )
        })}
      </NavigationMenu.List>

      <NavigationMenu.Portal>
        <NavigationMenu.Positioner sideOffset={12} className="z-50">
          <NavigationMenu.Popup className="origin-[var(--transform-origin)] rounded-2xl border border-line bg-white shadow-float transition-[opacity,transform] duration-200 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <NavigationMenu.Viewport />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  )
}
