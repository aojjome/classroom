# 학급보드 (Class Board)

학급 운영을 위한 웹앱

## 기술 스택

- **Next.js 16** (App Router)
- **TypeScript**
- **Prisma** + **PostgreSQL** (Supabase)
- **Vercel** (배포)
- **Tailwind CSS**

## 시작하기

```bash
npm install
cp .env.example .env
# .env 파일에 실제 값 입력
npx prisma generate
npm run dev
```

## 환경 변수

- `DATABASE_URL`, `DIRECT_URL`: Supabase PostgreSQL 연결 문자열
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase 클라이언트 키

## 프로젝트 구조

```
src/
├── app/           # Next.js App Router
├── features/      # 기능별 모듈
│   ├── dashboard/
│   ├── classroom-management/
│   └── boards/
├── components/    # 공통 UI 컴포넌트
├── hooks/         # 커스텀 훅
├── services/      # 데이터 처리
├── actions/       # Server Actions
├── shared/        # 공통 코드 (권한 등)
├── lib/           # 라이브러리 (Prisma, Supabase)
└── types/         # TypeScript 타입 정의
```

## 개발 규칙

자세한 규칙은 [agent.md](./agent.md) 참조
