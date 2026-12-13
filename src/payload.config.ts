import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { ko } from '@payloadcms/translations/languages/ko'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Faqs } from './collections/Faqs'
import { Guides } from './collections/Guides'
import { Inquiries } from './collections/Inquiries'
import { InquiryPhotos } from './collections/InquiryPhotos'
import { Media } from './collections/Media'
import { Notices } from './collections/Notices'
import { PriceItems } from './collections/PriceItems'
import { Reviews } from './collections/Reviews'
import { Users } from './collections/Users'
import { InquiryForm } from './globals/InquiryForm'
import { allowedOrigins, configuredServerURL } from './lib/origins'
import { Navigation } from './globals/Navigation'
import { migrations } from './migrations'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const serverURL = configuredServerURL()
const origins = allowedOrigins()

// 운영 환경: S3 호환 저장소(Supabase Storage)에 파일 저장.
// 환경변수가 없으면(로컬 개발) 프로젝트 폴더에 저장.
const useS3 = Boolean(process.env.S3_BUCKET)

// Vercel 서버는 파일을 쓸 수 없어서 S3 설정이 없으면 업로드가 전부 실패해요. 원인을 바로 알 수 있게 경고를 남겨요
if (process.env.VERCEL && !useS3) {
  console.error('[설정 오류] S3_BUCKET 환경변수가 없어요. Vercel에서는 사진·이미지 업로드가 실패해요.')
}

export default buildConfig({
  serverURL,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: ' | 리온IT 관리자',
      icons: [{ rel: 'icon', type: 'image/png', url: '/brand/icon.png' }],
    },
    components: {
      // 로그인 화면 로고와 왼쪽 위 아이콘을 리온IT 로고로
      graphics: {
        Logo: '/components/admin/Logo#AdminLogo',
        Icon: '/components/admin/Icon#AdminIcon',
      },
      // 오른쪽 위 '사이트 보기' 버튼 (모든 관리자 화면에 표시)
      actions: ['/components/admin/ViewSiteButton#ViewSiteButton'],
      // 상세 화면 맨 위 '‹ 목록으로' 버튼
      header: ['/components/admin/BackToList#BackToList'],
    },
  },
  i18n: {
    supportedLanguages: { ko },
    fallbackLanguage: 'ko',
  },
  collections: [Inquiries, InquiryPhotos, PriceItems, Reviews, Guides, Notices, Faqs, Media, Users],
  globals: [Navigation, SiteSettings, InquiryForm],
  editor: lexicalEditor(),
  // Vercel 로그에서 에러가 여러 줄로 쪼개지지 않게, 운영에서는 한 줄(JSON)로 기록해요
  logger: process.env.VERCEL ? { options: { level: 'info' } } : undefined,
  secret: process.env.PAYLOAD_SECRET || '',
  // 사용하지 않는 GraphQL API는 꺼서 공격 경로를 줄여요
  graphQL: { disable: true },
  cors: origins,
  csrf: origins,
  upload: {
    limits: { fileSize: 10 * 1024 * 1024 }, // 파일당 10MB
  },
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
      // Supabase 풀러는 연결 수가 정해져 있어서, 서버 하나가 여는 연결을 적게 유지해요
      max: Number(process.env.DB_POOL_MAX || 5),
      idleTimeoutMillis: 10_000,
    },
    // 운영(Vercel) 시작 시 마이그레이션 자동 적용. 로컬 개발은 스키마 자동 동기화(push)
    prodMigrations: migrations,
  }),
  sharp,
  plugins: [
    s3Storage({
      enabled: useS3,
      // S3를 켜든 끄든 DB 구조를 똑같이 유지 (로컬·운영 마이그레이션 차이 방지)
      alwaysInsertFields: true,
      collections: {
        media: true,
        // 문의 사진은 Payload를 거쳐서만 내려받게 해서 관리자 권한 검사를 유지해요
        'inquiry-photos': true,
      },
      bucket: process.env.S3_BUCKET || '',
      config: {
        endpoint: process.env.S3_ENDPOINT,
        region: process.env.S3_REGION || 'ap-northeast-2',
        forcePathStyle: true,
        // 최신 AWS SDK는 업로드마다 새 방식의 체크섬을 붙이는데,
        // Supabase 같은 S3 호환 저장소는 이를 거부할 수 있어 '꼭 필요할 때만'으로 바꿔요
        requestChecksumCalculation: 'WHEN_REQUIRED',
        responseChecksumValidation: 'WHEN_REQUIRED',
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    }),
  ],
})
