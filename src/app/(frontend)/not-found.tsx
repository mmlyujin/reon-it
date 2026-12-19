import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container-site" style={{ padding: '64px 20px', textAlign: 'center' }}>
      <h1>페이지를 찾을 수 없어요</h1>
      <p>주소가 바뀌었거나 없어진 페이지예요.</p>
      <Link href="/" className="btn btn-primary">
        홈으로 가기
      </Link>
    </div>
  )
}
