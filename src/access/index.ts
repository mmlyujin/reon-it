import type { Access, FieldAccess } from 'payload'

/** 누구나 (공개 데이터) */
export const anyone: Access = () => true

/** 로그인한 관리자만 */
export const authenticated: Access = ({ req: { user } }) => Boolean(user)

export const authenticatedField: FieldAccess = ({ req: { user } }) => Boolean(user)

/** 관리자는 전부, 방문자는 '공개' 상태 문서만 */
export const publishedOrAuthenticated: Access = ({ req: { user } }) => {
  if (user) return true
  return { _status: { equals: 'published' } }
}

/** 관리자는 전부, 방문자는 isPublished 체크된 문서만 */
export const visibleOrAuthenticated: Access = ({ req: { user } }) => {
  if (user) return true
  return { isPublished: { equals: true } }
}
