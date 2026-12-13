import { revalidatePath } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'

/**
 * 관리자 화면에서 저장하면 공개 사이트를 바로 새로 그려요.
 * (공개 페이지는 빠르게 보여주려고 미리 만들어 두기 때문에, 저장 시점에 갱신이 필요해요)
 */
const revalidateAll = (logger?: { warn: (msg: string) => void }) => {
  try {
    revalidatePath('/', 'layout')
  } catch (err) {
    // Next 요청 밖(스크립트·마이그레이션)에서 저장한 경우엔 건너뛰어요
    logger?.warn(`사이트 갱신 건너뜀: ${(err as Error).message}`)
  }
}

export const revalidateSite: GlobalAfterChangeHook = ({ doc, req }) => {
  revalidateAll(req.payload.logger)
  return doc
}

export const revalidateSiteOnChange: CollectionAfterChangeHook = ({ doc, req }) => {
  revalidateAll(req.payload.logger)
  return doc
}

export const revalidateSiteOnDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  revalidateAll(req.payload.logger)
  return doc
}
