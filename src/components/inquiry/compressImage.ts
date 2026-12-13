'use client'

/**
 * 사진을 브라우저에서 줄여서 보내요.
 * - 긴 변 1600px, JPG로 변환 (휴대폰 원본 5~10MB → 보통 0.2~0.5MB)
 * - 서버 요청 크기 제한(4.5MB)을 넘지 않게 하고, 느린 데이터 통신에서도 빨리 올라가요
 * - 사진 속 위치정보(GPS) 같은 메타데이터도 이 과정에서 지워져요
 */
const MAX_SIDE = 1600
const MAX_BYTES = 1.8 * 1024 * 1024

export class UnsupportedImageError extends Error {}

const toBlob = (canvas: HTMLCanvasElement, quality: number) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality))

export async function compressImage(file: File): Promise<File> {
  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  } catch {
    throw new UnsupportedImageError(file.name)
  }

  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new UnsupportedImageError(file.name)
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()

  let blob: Blob | null = null
  for (const quality of [0.82, 0.7, 0.55]) {
    blob = await toBlob(canvas, quality)
    if (blob && blob.size <= MAX_BYTES) break
  }
  if (!blob) throw new UnsupportedImageError(file.name)

  const base = file.name.replace(/\.[^.]+$/, '') || 'photo'
  return new File([blob], `${base}.jpg`, { type: 'image/jpeg' })
}
