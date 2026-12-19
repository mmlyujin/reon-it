import type { Metadata } from 'next'

import { PageHead, Placeholder } from '@/components/PageHead'

export const metadata: Metadata = { title: '매입 시세', description: '모델명으로 검색해서 예상 매입가를 확인하세요. 최종 금액은 제품 상태 확인 후 정해져요.' }

type Props = { searchParams: Promise<{ q?: string }> }

export default async function PricesPage({ searchParams }: Props) {
  const { q } = await searchParams
  const query = typeof q === 'string' ? q.slice(0, 100) : ''
  return (
    <>
      <PageHead
        variant="dark"
        title="내 기기 매입 시세"
        description="예상 매입가예요. 최종 금액은 제품 상태 확인 후 정해져요."
        crumbs={[{ label: '홈', href: '/' }, { label: '매입 시세' }]}
      >
        <form className="search-form" action="/prices" method="get" role="search" style={{ marginTop: 28, maxWidth: 720 }}>
          <label htmlFor="prices-search" className="sr-only">
            모델명 검색
          </label>
          <input id="prices-search" name="q" type="search" defaultValue={query} placeholder="모델명을 입력하세요 (예: 그램 15)" autoComplete="off" />
          <button type="submit" className="btn btn-primary">
            검색
          </button>
        </form>
      </PageHead>
      <div className="container-site">
        <div className="section--tight">
          <Placeholder>{query ? `'${query}' 검색 결과가 들어갈 자리예요. (단가표 기능 개발 예정)` : '단가표 목록이 들어갈 자리예요. (단가표 기능 개발 예정)'}</Placeholder>
        </div>
      </div>
    </>
  )
}
