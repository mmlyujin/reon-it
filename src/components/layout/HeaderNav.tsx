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
  // 글자만 있는 메뉴 — 마우스를 올리면 진해지고 초록 밑줄이 펼쳐져요. 현재 페이지는 밑줄이 늘 보여요.
  // 어두운 첫 화면 위(상단 data-tone=dark)에서는 흰 글자로 바뀌어요.
  const pill =
    'relative flex h-11 items-center px-4 text-lg font-semibold text-ink-500 no-underline transition-colors duration-200 hover:text-ink-950 data-popup-open:text-ink-950 ' +
    'after:absolute after:inset-x-4 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:rounded-full after:bg-go after:transition-transform after:duration-300 hover:after:scale-x-100 data-popup-open:after:scale-x-100 ' +
    'group-data-[tone=dark]/header:text-white/75 group-data-[tone=dark]/header:hover:text-white xl:px-5 xl:after:inset-x-5'

  return (
    <NavigationMenu.Root className="hidden lg:block">
      <NavigationMenu.List className="flex items-center gap-2 xl:gap-4">
        {items.map((item) => {
          const active = isActive(pathname, item.href)
          if (!item.children?.length) {
            return (
              <NavigationMenu.Item key={item.href}>
                <NavigationMenu.Link
                  render={<NextLink href={item.href} />}
                  className={cn(pill, active && 'text-ink-950 after:scale-x-100 group-data-[tone=dark]/header:text-white')}
                  aria-current={active ? 'page' : undefined}
                >
                  {item.label}
                </NavigationMenu.Link>
              </NavigationMenu.Item>
            )
          }
          return (
            <NavigationMenu.Item key={item.href}>
              <NavigationMenu.Trigger className={cn(pill, 'cursor-pointer border-0 bg-transparent', active && 'text-ink-950 after:scale-x-100 group-data-[tone=dark]/header:text-white')}>
                {item.label}
              </NavigationMenu.Trigger>
              <NavigationMenu.Content className="w-max min-w-56 p-2 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0">
                <ul className="m-0 grid list-none gap-0.5 p-0">
                  <li>
                    <NavigationMenu.Link
                      render={<NextLink href={item.href} />}
                      className="block rounded-xl px-4 py-3 text-base font-bold text-ink-950 no-underline hover:bg-mist"
                    >
                      {item.label} 전체
                    </NavigationMenu.Link>
                  </li>
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <NavigationMenu.Link
                        render={<NextLink href={child.href} />}
                        className="block rounded-xl px-4 py-3 text-base text-ink-700 no-underline hover:bg-mist hover:text-ink-950"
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
