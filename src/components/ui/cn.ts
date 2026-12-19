/** 조건부 클래스 이름을 이어 붙여요 (false·undefined는 빠져요) */
export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}
