/**
 * 이 사이트로 인정하는 주소 목록.
 * - NEXT_PUBLIC_SERVER_URL: 실제 도메인 (오픈 전엔 Vercel 기본 주소)
 * - Vercel이 배포마다 자동으로 주는 주소들 (미리보기·브랜치·프로젝트 기본 주소)
 * 관리자 로그인(CSRF)과 견적 신청 출처 확인에 같이 써요.
 */
const https = (host?: string) => (host ? `https://${host}` : null)

export const configuredServerURL = (): string | undefined => {
  // 미리보기 배포는 주소가 매번 달라서 고정 주소를 쓰지 않아요 (상대 주소로 동작)
  if (process.env.VERCEL_ENV === 'preview') return undefined
  return process.env.NEXT_PUBLIC_SERVER_URL || https(process.env.VERCEL_PROJECT_PRODUCTION_URL) || undefined
}

export const allowedOrigins = (): string[] =>
  Array.from(
    new Set(
      [
        process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
        https(process.env.VERCEL_URL),
        https(process.env.VERCEL_BRANCH_URL),
        https(process.env.VERCEL_PROJECT_PRODUCTION_URL),
      ]
        .filter((u): u is string => Boolean(u))
        .map((u) => new URL(u).origin),
    ),
  )

/** 메일 속 링크처럼 절대 주소가 꼭 필요할 때 */
export const absoluteBaseURL = (): string =>
  configuredServerURL() || https(process.env.VERCEL_URL) || 'http://localhost:3000'
