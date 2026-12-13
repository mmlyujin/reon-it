# 리온IT 홈페이지

중고 노트북·IT기기 매입 홍보 사이트 + 관리자(CMS).

- **프레임워크:** Next.js 16.5 + Payload CMS 3 (관리자 화면 `/admin`)
- **DB:** PostgreSQL (운영: Supabase 서울 리전)
- **파일:** 로컬 폴더(개발) / Supabase Storage S3 호환(운영)
- **배포:** Vercel 서울 리전(`icn1`)

## 로컬 실행

```bash
cp .env.example .env   # 값 채우기
pnpm install
pnpm dev               # http://localhost:3000/admin 에서 첫 관리자 계정 생성
```

## 데이터 구조

| 구분 | 이름 | 공개 여부 |
|---|---|---|
| 문의 | 매입 문의 `inquiries`, 문의 사진 `inquiry-photos` | 관리자만 |
| 단가표 | 매입 단가표 `price-items` | 공개 체크된 것만 |
| 콘텐츠 | 매입 후기 `reviews`, 매입 가이드 `guides`, 이미지 `media` | 게시된 것만 |
| 고객센터 | 공지사항 `notices`, FAQ `faqs` | 게시·공개된 것만 |
| 설정 | 사이트 설정 `site-settings`, 견적 신청 폼 설정 `inquiry-form` | 읽기 공개, 수정은 관리자 |
| 계정 | 관리자 `users` | 관리자만 (공개 가입 없음) |

## 보안 원칙

- 방문자는 문의·문의 사진을 API로 직접 만들거나 볼 수 없음 (서버 접수 경로에서만 생성)
- 문의 사진 파일은 관리자 로그인 상태에서만 열림
- 이미지 업로드는 JPG·PNG·WEBP(+문의 사진 HEIC)만, SVG·XML 차단, 파일당 10MB
- 관리자 로그인 5회 실패 시 10분 잠금
- GraphQL API 비활성화
- 처리 완료 후 3개월 지난 문의·사진 자동 파기 (`/cron/purge-inquiries`, 매일 03:00 KST)
- Next.js·Payload 보안 패치는 나오는 즉시 적용 (Dependabot)

## 스키마 변경 시

```bash
pnpm payload migrate:create 변경이름   # 마이그레이션 파일 생성 후 함께 커밋
```
