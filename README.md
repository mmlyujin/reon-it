# 리온IT 홈페이지

중고 노트북·IT기기 매입 홍보 사이트 + 관리자(CMS).

- **프레임워크:** Next.js 16.5 + Payload CMS 3 (관리자 화면 `/admin`)
- **DB:** PostgreSQL (운영: Supabase 서울 리전)
- **파일:** 로컬 폴더(개발) / Supabase Storage S3 호환(운영)
- **배포:** Vercel 서울 리전(`icn1`)

## 로컬 실행

필요한 버전: **Node 26** (`.nvmrc`), **pnpm 10** (`packageManager`). pnpm 12 이상은 지원하지 않아요.

```bash
nvm use                       # Node 26
npm install -g pnpm@10        # pnpm 10 고정
cp .env.example .env          # DATABASE_URL, PAYLOAD_SECRET 채우기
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
| 설정 | 메뉴 설정 `navigation`, 사이트 설정 `site-settings`, 견적 신청 폼 설정 `inquiry-form` | 읽기 공개, 수정은 관리자 |
| 계정 | 관리자 `users` | 관리자만 (공개 가입 없음) |

## 사이트맵

| 경로 | 페이지 |
|---|---|
| `/` | 홈 |
| `/purchase` (`#process` `#methods` `#items` `#rejection`) | 매입 안내 |
| `/purchase/prepare`, `/purchase/data-erasure` | 매각 전 준비, 데이터 삭제 안내 |
| `/prices` | 매입 시세 |
| `/business` | 기업·기관 매입 (기업용 신청 폼) |
| `/reviews` | 매입 후기 |
| `/support`, `/support/notices`, `/support/faq` | 고객센터 |
| `/inquiry` (`?type=business`, `?model=모델명`) | 견적 신청 |
| `/privacy`, `/terms` | 개인정보처리방침, 이용약관 |

상단 메뉴·강조 버튼·하단 링크는 관리자 화면 **설정 > 메뉴 설정**에서 바꿔요.

## 견적 신청 접수 (`POST /inquiry/submit`)

- 방문자가 문의를 만들 수 있는 유일한 경로. 항목별 필수/선택/안 받음은 **견적 신청 폼 설정**을 따름
- 선택 항목은 선택 동의를 했을 때만 저장
- 스팸 방지: 숨은 함정 칸, 페이지 연 뒤 3초 이내 제출 차단, IP별 10분 5회, 같은 연락처 1시간 3회, 사이트 전체 1분 20회, 다른 사이트에서 보낸 요청 차단
- 사진: 브라우저에서 긴 변 1600px JPG로 압축 후 전송 (Vercel 요청 4.5MB 제한 대응), 서버에서 파일 내용으로 형식 재확인, HEIC는 안내 후 거부
- 접수 후 사이트 설정의 이메일로 알림 (메일 발송 설정 후 동작, 문자·알림톡은 추후)

## 보안 원칙

- 방문자는 문의·문의 사진을 API로 직접 만들거나 볼 수 없음 (서버 접수 경로에서만 생성)
- 문의 사진 파일은 관리자 로그인 상태에서만 열림
- 이미지 업로드는 JPG·PNG·WEBP(+문의 사진 HEIC)만, SVG·XML 차단, 파일당 10MB
- 관리자 로그인 5회 실패 시 10분 잠금
- GraphQL API 비활성화
- 처리 완료 후 3개월 지난 문의·사진 자동 파기 (`/cron/purge-inquiries`, 매일 03:00 KST)
- Next.js·Payload 보안 패치는 나오는 즉시 적용 (Dependabot)

## 로컬에서 운영 빌드 확인

`pnpm dev`로 자동 동기화한 DB로는 운영 빌드가 마이그레이션 확인 질문에서 멈춰요. 빈 DB로 확인하세요.

```bash
createdb reon_build
DATABASE_URL=postgresql://postgres@localhost:5432/reon_build pnpm build
```

## 스키마 변경 시

```bash
pnpm payload migrate:create 변경이름   # 마이그레이션 파일 생성 후 함께 커밋
```
