'use client'

import { Accordion } from '@base-ui/react/accordion'

/** 자주 묻는 질문 펼침 목록 (Base UI Accordion) — 키보드·화면 낭독기로도 열고 닫을 수 있어요 */
export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Accordion.Root className="border-t border-ink-950">
      {items.map((item) => (
        <Accordion.Item key={item.q} className="border-b border-line">
          <Accordion.Header className="m-0">
            <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-6 border-0 bg-transparent py-6 text-left text-lg font-bold text-ink-950 md:text-xl">
              <span className="flex gap-3">
                <span className="text-accent">Q.</span>
                {item.q}
              </span>
              <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-colors group-hover:border-ink-950 group-data-panel-open:bg-ink-950 group-data-panel-open:text-white">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="transition-transform duration-200 group-data-panel-open:rotate-45">
                  <path d="M7 1v12M1 7h12" />
                </svg>
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-200 ease-out data-ending-style:h-0 data-starting-style:h-0">
            <p className="m-0 pb-6 pl-8 text-base whitespace-pre-line text-ink-700 md:text-lg">{item.a}</p>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}
