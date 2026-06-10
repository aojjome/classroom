# AGENTS.md

## Project

학급보드(Class Board) 웹앱 프로젝트.

목표는 정적 시안이 아니라 실제 운영 가능한 웹앱을 만드는 것이다.

기술 스택:

* Next.js (App Router)
* TypeScript
* Prisma
* PostgreSQL (Supabase)
* Vercel

---

## 핵심 규칙

* 정적 HTML 시안 만들지 말 것
* index.html 하나로 구현하지 말 것
* page.tsx에 모든 코드 몰아넣지 말 것
* 기존 구조를 깨지 말 것

---

## 구조 원칙

page.tsx는 화면 조립만 담당한다.

UI → components

상태 로직 → hooks

데이터 처리 → services 또는 actions

타입 → types.ts

공통 코드 → shared

기능 코드는 src/features 아래에 둔다.

예시:

src/features/dashboard

src/features/classroom-management

src/features/boards

---

## 데이터 원칙

중요 데이터는 TypeScript 타입으로 정의한다.

DB 관련 코드는 Prisma를 사용한다.

Prisma 설정:

prisma/schema.prisma

src/lib/prisma

---

## 권한

역할:

* teacher
* student
* parent
* admin

권한 로직은 가능한 한 한 곳에서 관리한다.

---

## 작업 방식

새 기능을 만들 때:

1. 기존 구조 확인
2. 적절한 feature 폴더 사용
3. 필요한 컴포넌트 분리
4. 빌드 확인
5. 변경 내용 요약

---

## 완료 조건

가능하면 실행:

npm run build

성공 여부를 보고한다.

빌드 실패 시 원인과 해결 방안을 설명한다.
