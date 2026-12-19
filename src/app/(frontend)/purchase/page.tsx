import type { Metadata } from 'next'
import Link from 'next/link'

import { PageHead } from '@/components/PageHead'

export const metadata: Metadata = {
  title: '매입 안내',
  description: '리온IT 중고 노트북·IT기기 매입 절차, 매입 방식, 매입 품목, 매입 불가 기준을 안내해요.',
}

/*
 * 문구는 클라이언트 체크리스트 답변을 바탕으로 한 초안이에요. (리온IT 검토 후 확정)
 */
const STEPS = [
  { title: '매입 상담 신청', text: '견적 신청서, 카카오톡, 전화 중 편한 방법으로 신청해 주세요.' },
  { title: '예상 견적 안내', text: '모델명과 제품 상태를 보고 예상 매입가를 알려드려요.' },
  { title: '제품 픽업', text: '출장·택배·방문·퀵 중 정하신 방법으로 제품을 받아요.' },
  { title: '제품 상태 확인 (검수)', text: '실제 제품의 상태와 구성품, 사양을 꼼꼼히 확인해요.' },
  { title: '최종 견적 확인', text: '확인 결과와 최종 금액을 알려드리고, 동의하셔야 거래가 확정돼요.' },
  { title: '입금 완료', text: '최종 금액에 동의하시면 당일 입금을 원칙으로 해요.' },
]

const METHODS = [
  { title: '출장 매입', text: '전국 출장 상담이 가능해요. 지역, 제품 가치, 수량에 따라 출장 여부를 정해요.' },
  { title: '택배 매입', text: '전국 어디서나 가능해요. 상담으로 매입 가능이 확인된 제품은 기본 택배비를 리온IT가 부담해요.' },
  { title: '매장 방문 매입', text: '사전 예약 후 방문해 주세요. 평일 오전 10시 ~ 오후 7시.' },
  { title: '퀵 매입', text: '지역과 제품에 따라 상담 후 진행하고, 퀵 비용은 미리 협의해요.' },
]

const ITEMS = ['노트북', '맥북', '태블릿·아이패드', '데스크톱', '모니터', '그래픽카드', 'RAM·SSD 등 부품']

const REJECTIONS = [
  '분실·도난이 의심되는 제품',
  '소유권을 확인할 수 없는 제품',
  '계정·활성화 잠금을 풀 수 없는 제품',
  '안전상 위험이 있는 제품 (배터리 부풀음 등)',
]

export default function PurchasePage() {
  return (
    <>
      <PageHead
        title="매입 안내"
        description="상담부터 입금까지, 리온IT 매입 과정을 한눈에 확인하세요."
        tabs={[
          { label: '매입 절차', href: '#process' },
          { label: '매입 방식', href: '#methods' },
          { label: '매입 품목', href: '#items' },
          { label: '매입 불가 기준', href: '#rejection' },
        ]}
      />
      <div className="container-site">
        <section id="process" className="section" aria-labelledby="process-title">
          <h2 id="process-title">매입 절차</h2>
          <ol className="steps">
            {STEPS.map((s) => (
              <li key={s.title} className="reveal">
                <div>
                  <h3 style={{ margin: 0 }}>{s.title}</h3>
                  <p style={{ margin: 0 }}>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="notice-box">
            고객님 동의 없이 거래를 확정하지 않아요. 최종 금액에 동의하지 않으시면 반송해 드려요.
            <br />
            (단순 변심이나 처음 안내한 상태와 실제 상태가 다른 경우 반송 택배비와 점검비 1만 원은 고객 부담이에요.)
          </p>
        </section>

        <section id="methods" className="section" aria-labelledby="methods-title">
          <h2 id="methods-title">매입 방식</h2>
          <ul className="card-grid">
            {METHODS.map((m) => (
              <li key={m.title} className="card reveal">
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="items" className="section" aria-labelledby="items-title">
          <h2 id="items-title">매입 품목</h2>
          <p>브랜드·연식 제한 없이 상담해 드려요. 고장·파손 제품도 상담 가능해요.</p>
          <ul className="chips">
            {ITEMS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section id="rejection" className="section" aria-labelledby="rejection-title">
          <h2 id="rejection-title">매입 불가 기준</h2>
          <ul>
            {REJECTIONS.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p>침수·고장 제품은 상태에 따라 따로 견적을 드려요.</p>
          <p>
            <Link href="/purchase/prepare">판매 전 계정 로그아웃·잠금 해제 방법 보기 →</Link>
          </p>
        </section>

        <p className="section--tight">
          <Link href="/inquiry" className="btn btn-primary btn-lg">
            지금 견적 신청하기
          </Link>
        </p>
      </div>
    </>
  )
}
