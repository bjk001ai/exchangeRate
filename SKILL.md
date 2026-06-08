# SKILL Matrix: 테크 스택 및 수익화 역량 명세서

> [!NOTE]
> 본 문서는 핵심 기술 명세와 명령어 규격을 정의합니다.

---

## 1. 핵심 기술 스킬 개요 (Core Technical Skills Summary)

### Backend & Data Pipeline
* **FastAPI**: Asynchronous Request 핸들링, Background Tasks를 활용한 외부 금융 API 논블로킹(Non-blocking) 수집 및 정제 처리.
* **HTTPX (Async)**: 멀티스레드 기반 크롤링 대신 이벤트 루프 기반의 초고속 퍼블릭 데이터 브로커 통신 처리.
* **PostgreSQL / Supabase**: 시계열 환율 데이터 인덱싱 최적화, 타임존 불변(Immutable) 생성형 컬럼 정의, BEFORE INSERT 트리거 함수를 통한 무결성 확보 및 중복 데이터 원천 차단.

### Frontend & UI/UX
* **Next.js (App Router)**: `revalidate` 옵션을 이용한 증분 정적 재생성(ISR) 및 SSR 최적화. 1만 명이 접속해도 DB 호출은 시간당 1회로 억제하는 비용 극대화 설계.
* **Recharts & Tailwind CSS**: SVG 기반 반응형 금융 차트(`ResponsiveContainer`, `AreaChart`) 컴포넌트 설계 및 다크모드 대응 투자 앱 스타일 가이드라인 구축.

### DevOps & Automation
* **Edge Hosting**: Vercel & Render 연동 무중단 배포(CI/CD 자동화).
* **Cron-Alternative Pipeline**: UptimeRobot 웹훅을 이용하여 Render 무료 서버의 Cold Start를 깨우고 매일 아침 9시 환율을 강제 적재하는 크론 대체 아키텍처.

## 2. Monetization & Business Skills

### 트래픽 자본화 역량 (Traffic-to-Capital)
* **동적 SEO 페이지 빌딩**: Next.js 동적 라우팅을 이용해 일별/시간별 급변하는 금융 키워드 타겟팅 랜딩 페이지 자동 생성 및 구글 상단 노출 유도.

### 마이크로 SaaS 빌드업 역량
* **개인화 푸시 알림 파이프라인**: 유저의 목표 도달 환율을 추적하는 웹훅 트리거 설계 및 Supabase Auth 연동.