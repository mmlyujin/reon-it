/**
 * 파일의 실제 내용(앞부분 바이트)으로 이미지 형식을 확인해요.
 * 브라우저가 보내는 파일 형식 정보는 조작할 수 있어서 믿지 않아요.
 */
export type SniffedImage = { mimetype: 'image/jpeg' | 'image/png' | 'image/webp'; ext: 'jpg' | 'png' | 'webp' }

export const sniffImage = (buf: Uint8Array): SniffedImage | null => {
  if (buf.length < 12) return null
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return { mimetype: 'image/jpeg', ext: 'jpg' }
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 && buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a) {
    return { mimetype: 'image/png', ext: 'png' }
  }
  // WEBP: "RIFF" .... "WEBP"
  const ascii = (from: number, to: number) => String.fromCharCode(...buf.slice(from, to))
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return { mimetype: 'image/webp', ext: 'webp' }
  return null
}

/** HEIC(아이폰 기본 형식)인지 — 안내 문구를 다르게 보여주려고 확인해요 */
export const isHeic = (buf: Uint8Array): boolean => {
  if (buf.length < 12) return false
  const box = String.fromCharCode(...buf.slice(4, 8))
  const brand = String.fromCharCode(...buf.slice(8, 12))
  return box === 'ftyp' && ['heic', 'heix', 'hevc', 'hevx', 'mif1', 'msf1', 'heis'].includes(brand)
}
