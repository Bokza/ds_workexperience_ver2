'use client'

import { useCallback, useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

function useTheme() {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light')
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggleTheme }
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-accent-300 hover:text-accent-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-accent-600 dark:hover:text-accent-400"
    >
      {isDark ? (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.7} stroke="currentColor" className="h-[18px] w-[18px]">
          <circle cx="12" cy="12" r="4.2" />
          <path
            strokeLinecap="round"
            d="M12 2.5v2M12 19.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2.5 12h2M19.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.7} stroke="currentColor" className="h-[18px] w-[18px]">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11Z" />
        </svg>
      )}
    </button>
  )
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10 flex items-baseline gap-3 sm:mb-14">
      <span className="font-mono text-sm font-medium text-accent-600 dark:text-accent-400">{eyebrow}</span>
      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">{title}</h2>
      <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" aria-hidden />
    </div>
  )
}

const navSections = [
  { id: 'technical-overview', label: 'Summary' },
  { id: 'work-experience', label: 'Career' },
]

function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}

const sectionIds = navSections.map((s) => s.id)

function Header() {
  const activeId = useActiveSection(sectionIds)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-md print:hidden dark:border-slate-800/70 dark:bg-slate-950/80">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-mono text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Jaebok<span className="text-accent-600 dark:text-accent-400">.</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {navSections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                activeId === section.id
                  ? 'bg-accent-50 text-accent-700 dark:bg-accent-500/10 dark:text-accent-300'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
              }`}
            >
              {section.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="메뉴 열기"
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300 md:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.7} stroke="currentColor" className="h-[18px] w-[18px]">
              {menuOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-slate-200 bg-white px-5 py-3 md:hidden dark:border-slate-800 dark:bg-slate-950">
          <ul className="flex flex-col gap-1">
            {navSections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                    activeId === section.id
                      ? 'bg-accent-50 text-accent-700 dark:bg-accent-500/10 dark:text-accent-300'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

function Hero() {
  const contactLinks = [
    { label: '포트폴리오', href: 'https://ds-portfolio-v2.vercel.app/' },
    { label: '이력서', href: 'https://ds-resume-ver2.vercel.app/' },
  ]

  return (
    <section id="top" className="scroll-mt-20 px-5 pt-14 pb-10 sm:px-8 sm:pt-20">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-10 sm:flex-row sm:items-center sm:gap-14">
        <img
          src="/profile.jpeg"
          alt="이재복 프로필 사진"
          className="aspect-4/5 w-28 shrink-0 rounded-2xl object-cover ring-1 ring-slate-200 sm:w-36 dark:ring-slate-800"
        />

        <div className="flex-1">
          <p className="mb-3 font-mono text-sm font-medium text-accent-600 dark:text-accent-400">Data Scientist</p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">경력기술서</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            데이터를 분석하는 것에서 끝나지 않고, 실제 서비스에서 활용되어 고객과
            <br />
            비즈니스에 가치를 만들어내는 데이터 사이언티스트 이재복입니다.
          </p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
            <span>총 경력 3년</span>
            <span>현 직장 팬오션</span>
            <span>서울 관악구</span>
            <span>010-6426-9707</span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="mailto:j_be_@naver.com"
              className="rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-slate-700 transition hover:border-accent-300 hover:text-accent-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-accent-600 dark:hover:text-accent-400"
            >
              j_be_@naver.com
            </a>
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-200 px-4 py-1.5 text-sm font-medium text-slate-700 transition hover:border-accent-300 hover:text-accent-700 dark:border-slate-700 dark:text-slate-300 dark:hover:border-accent-600 dark:hover:text-accent-400"
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TechSummary() {
  const items = [
    'RAG 챗봇과 LLM Agent 설계·개발 및 운영 경험',
    '시계열 예측, 이상 탐지, 강화학습 모델 개발 및 운영 경험',
    'BentoML, Airflow, MLflow 기반 MLOps 및 운영 자동화 구축 경험',
    '실시간 추론 API 및 모니터링 환경 구축 경험',
    '건물 에너지, 해운, 저수지 등 여러 도메인의 서비스 개발 경험',
    'AWS 기반 데이터 레이크 구축 및 ML 서비스 운영 경험',
  ]

  return (
    <section id="technical-overview" className="scroll-mt-20 bg-slate-50 px-5 py-16 sm:px-8 sm:py-20 dark:bg-slate-900/40">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="01" title="Summary" />
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-950">
          <ul className="grid gap-3 sm:grid-cols-2">
            {items.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                <span className="mt-0.5 shrink-0 text-accent-500 dark:text-accent-400">→</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function TechTags({ items }: { items: string }) {
  return (
    <div className="mt-5 flex flex-wrap gap-1.5">
      {items.split(',').map((item) => (
        <span
          key={item}
          className="rounded-md bg-slate-100 px-2.5 py-1 text-sm font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200"
        >
          {item.trim()}
        </span>
      ))}
    </div>
  )
}

function ProjectCard({
  num,
  title,
  period,
  role,
  contribution,
  overview,
  tasks,
  achievements,
  techStack,
}: {
  num: number
  title: string
  period: string
  role: string
  contribution: string
  overview: string
  tasks: { text: string; sub?: boolean }[]
  achievements: { text: string; highlight?: boolean }[]
  techStack: string
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          <span className="mr-1 font-mono text-accent-600 dark:text-accent-400">{num}.</span>
          {title}
        </h4>
        <span className="font-mono text-xs text-slate-400 dark:text-slate-500">{period}</span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{role}</span>
        <span className="rounded-md bg-accent-50 px-2 py-1 text-xs font-semibold text-accent-700 dark:bg-accent-500/10 dark:text-accent-300">
          기여도 {contribution}
        </span>
      </div>

      <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-400">{overview}</p>

      <div className="mt-6 grid gap-8 sm:grid-cols-2">
        <div>
          <h5 className="mb-3 text-sm font-semibold tracking-wide text-slate-400 uppercase dark:text-slate-500">
            주요 업무
          </h5>
          <ul className="space-y-1.5">
            {tasks.map((task, i) =>
              task.sub ? (
                <li
                  key={i}
                  className="ml-3.5 border-l border-slate-200 pl-3 text-sm leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-500"
                >
                  {task.text}
                </li>
              ) : (
                <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-300 dark:bg-slate-600" />
                  {task.text}
                </li>
              ),
            )}
          </ul>
        </div>

        <div>
          <h5 className="mb-3 text-sm font-semibold tracking-wide text-slate-400 uppercase dark:text-slate-500">
            주요 성과
          </h5>
          <ul className="space-y-1.5">
            {achievements.map((a, i) => (
              <li
                key={i}
                className={`flex gap-2 text-sm leading-relaxed ${
                  a.highlight ? 'font-semibold text-slate-900 dark:text-slate-100' : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <span className="mt-0.5 shrink-0 text-accent-500 dark:text-accent-400">✓</span>
                {a.text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <TechTags items={techStack} />
    </div>
  )
}

function CareerHistory() {
  return (
    <section id="work-experience" className="scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="02" title="Career" />

        <ol className="relative space-y-14 border-l border-slate-200 pl-8 dark:border-slate-800">
          <li className="relative">
            <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-500 ring-4 ring-white dark:ring-slate-950" />
            <p className="font-mono text-xs font-medium text-accent-600 dark:text-accent-400">2026.11 ~ 현재</p>
            <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">팬오션</h3>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Data Scientist</p>

            <div className="mt-6 space-y-5">
              <ProjectCard
                num={1}
                title="사내 자료 찾기 RAG 챗봇"
                period="2026.11 ~ 현재"
                role="기획·설계부터 서버 운영까지"
                contribution="100%"
                overview="사내 게시판과 사규의 글·첨부를 찾아 출처와 함께 답하는 챗봇 개발 및 운영"
                tasks={[
                  { text: 'API 없는 그룹웨어의 글 2,787건과 첨부 4,383개 수집, Airflow로 매주 갱신' },
                  { text: 'pgvector 의미 검색과 pg_trgm 단어 검색을 RRF로 합친 하이브리드 검색 구현' },
                  { text: '도구 5개를 쓰는 에이전트 루프를 프레임워크 없이 직접 구현' },
                  { text: '서버가 확인한 출처 링크만 답변에 붙이는 구조 설계' },
                  { text: '임베딩은 사내 서버에서 처리해 글이 회사 밖에 남지 않게 설계' },
                ]}
                achievements={[
                  { text: '검색 시간 p95 5.61초 → 1.31초 단축', highlight: true },
                  { text: '시험 질문 71개에서 지어낸 링크 0건' },
                  { text: '전사 공개 및 사규까지 범위 확대' },
                ]}
                techStack="pgvector, bge-m3, FastAPI, React, Airflow"
              />

              <ProjectCard
                num={2}
                title="선박 위치 데이터 레이크"
                period="2026.12 ~ 현재"
                role="조사·설계부터 자동화·검증까지"
                contribution="100%"
                overview="10년치 선박 위치 원본을 Iceberg 테이블로 바꿔 SQL로 바로 조회하는 데이터 레이크 구축"
                tasks={[
                  { text: '다섯 가지 방식을 비교해 S3·Iceberg·Athena 구조 선택' },
                  { text: '원본을 21개 구간으로 나눠 약 20분에 변환' },
                  { text: '매일 최근 14일을 다시 합치는 자동 갱신과 실패 알림 구축' },
                  { text: 'CloudFormation으로 자원 12개를 코드로 관리' },
                ]}
                achievements={[
                  { text: '저장 용량 613GB → 16.6GB 절감', highlight: true },
                  { text: '2.6억 행을 SQL로 조회' },
                  { text: '원본과 대조해 14일 행 수와 3일 치 값 일치 확인' },
                ]}
                techStack="S3, Iceberg, Athena, CloudFormation, DuckDB"
              />

              <ProjectCard
                num={3}
                title="공선 현황 대시보드"
                period="2026.12 ~ 현재"
                role="기획부터 화면·검증까지"
                contribution="100%"
                overview="앞으로 4주 안에 싣는 곳에 도착할 공선을 세계 지도로 보여 주는 대시보드 개발"
                tasks={[
                  { text: 'Canvas 기반 세계 지도와 최근 1년 평균 비교 화면 구현' },
                  { text: '날짜를 되돌려 지난 1년을 재생하는 기능 구현' },
                  { text: '데이터 갱신 파이프라인과 화면 계산 테스트 81개 작성' },
                ]}
                achievements={[
                  { text: '화면 숫자 9,438개가 원본과 모두 일치', highlight: true },
                  { text: '명령 하나로 약 20초 만에 데이터 갱신' },
                  { text: '사내 서버에서 운영 중' },
                ]}
                techStack="JavaScript, Canvas, Plotly, Athena, Python"
              />
            </div>
          </li>

          <li className="relative">
            <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-500 ring-4 ring-white dark:ring-slate-950" />
            <p className="font-mono text-xs font-medium text-accent-600 dark:text-accent-400">2024.10 ~ 2026.06</p>
            <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">이에이엔테크놀로지</h3>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Data Scientist</p>

            <div className="mt-6 space-y-5">
              <ProjectCard
                num={4}
                title="건물 에너지 사용량 예측 서비스 (Energy Prediction Service)"
                period="2025.01 ~ 2025.07"
                role="예측 모델 설계 및 MLOps 구축"
                contribution="70%"
                overview="15분 단위 에너지 데이터를 기반으로 전력 수요 및 낭비 에너지를 예측하는 ML 서비스 개발"
                tasks={[
                  { text: '사용량 예측 모델과 낭비량 예측 모델 분리 설계' },
                  { text: '권장 사용량 지표 정의 및 산출 로직 설계' },
                  { text: '딥러닝 모델 SegRNN을 1차 배포한 뒤 정확도와 재학습 비용을 따져 건물별 XGBoost로 전환' },
                  { text: '시간·월 Sin/Cos 주기 인코딩과 요일·공휴일 피처 설계' },
                  { text: 'Optuna와 시계열 교차검증으로 건물별 하이퍼파라미터 자동 튜닝' },
                  { text: 'MLflow에 저장한 건물별 최적 설정으로 매일 재학습하는 구조 설계' },
                  { text: 'BentoML 기반 학습·예측·튜닝 API 개발' },
                ]}
                achievements={[
                  { text: '에너지 사용량 예측 모델 R² 0.93 달성', highlight: true },
                  { text: '낭비량 예측 모델 MAPE 8.9% 달성', highlight: true },
                  { text: '11개 건물 프로덕션 운영 적용' },
                  { text: '15분 단위로 하루 96구간 예측' },
                ]}
                techStack="XGBoost, Optuna, BentoML, MLflow, Grafana"
              />

              <ProjectCard
                num={5}
                title="건물 재실 예측 서비스 (Occupancy Assumption Service)"
                period="2024.11 ~ 2025.04"
                role="ML 모델 설계 및 API 개발"
                contribution="70%"
                overview="건물 에너지 데이터를 기반으로 재실 여부 및 재실 밀도를 추론하여 HVAC·조명 자동제어에 활용한 ML 서비스 개발"
                tasks={[
                  { text: '전열은 HMM, 전등은 KMeans + 대기전력 기준값으로 나눈 재실 추론 알고리즘 설계' },
                  { text: 'Gaussian Smoothing 기반 재실 패턴 안정화 로직 구현' },
                  { text: '이상치 제거, 공휴일 제외, 대기전력 감지를 포함한 전처리 파이프라인 구축' },
                  { text: '최근 2주 새벽 3시 전력의 99분위수로 대기전력 기준 자동 계산' },
                  { text: 'BentoML 기반 실시간 추론 API와 기간 단위 Backfill API 개발' },
                  { text: 'Grafana·Prometheus 기반 실시간 모니터링 환경 구축' },
                  { text: '재실 강도를 0~100으로 나타내는 밀집도 지표 설계' },
                ]}
                achievements={[
                  { text: '10개 건물 프로덕션 배포 및 운영' },
                  { text: 'HVAC·조명 자동제어에 연결해 비재실 구간 에너지 낭비 감소', highlight: true },
                  { text: '15분마다 재실 판단, API 응답 3~5초' },
                ]}
                techStack="HMM, KMeans, BentoML, Grafana"
              />

              <ProjectCard
                num={6}
                title="건물 에너지·IAQ 이상 탐지 서비스 (Anomaly Detection Service)"
                period="2025.02 ~ 2025.03"
                role="이상 탐지 알고리즘 및 API 개발"
                contribution="70%"
                overview="에너지 및 IAQ 센서 데이터를 정기적으로 분석하여 장비 이상·통신 오류·비정상 패턴을 탐지하는 시스템 개발"
                tasks={[
                  { text: '두 기법이 모두 이상일 때만 알리는 Hampel·IQR 앙상블 설계' },
                  { text: '같은 값이 24시간 이어지면 멈춘 센서로 보는 탐지 구현' },
                  { text: '누적값이 줄어들면 데이터 오류로 보는 탐지 구현' },
                  { text: '센서 유형에 따라 탐지 창을 1시간과 3시간으로 구분' },
                  { text: '시간대 정리부터 보간까지 7단계 전처리 파이프라인 구축' },
                  { text: '요청을 8개까지 동시에 처리하는 BentoML 추론 API 개발' },
                ]}
                achievements={[
                  { text: '단일 규칙 대비 오탐지 30~40% 감소', highlight: true },
                  { text: '센서 8,896개 감시 환경 구축' },
                  { text: '급변, 멈춘 센서, 누적값 오류 3종을 자동 기록해 장비 고장 조기 탐지' },
                ]}
                techStack="Hampel filter, Pandas, SciPy, BentoML"
              />

              <ProjectCard
                num={7}
                title="DQN 기반 HVAC 자동 제어 시스템 (DQN-based HVAC Control)"
                period="2025.12 ~ 2026.06"
                role="강화학습 시스템 설계 및 운영 자동화"
                contribution="100%"
                overview="DQN 강화학습으로 실내기 설정온도를 15분마다 자동 조정하는 제어 시스템 개발"
                tasks={[
                  { text: 'HVAC 제어용 강화학습 환경 설계' },
                  { text: '상태: 적정 온도와의 차이, 설정온도, 외기온도', sub: true },
                  { text: '행동: 설정온도 −2~+2°C 5단계', sub: true },
                  { text: '보상 1: 적정 온도에 가까울수록 높은 가우시안 점수', sub: true },
                  { text: '보상 2: 이전보다 적정 온도에 가까워진 개선량 점수', sub: true },
                  { text: '패널티: 사람이 바꾼 폭만큼 감점', sub: true },
                  { text: '사람이 설정을 바꾸면 45분 동안 제어와 학습을 멈추는 로직 구현' },
                  { text: 'Target Network, Replay Buffer, Action Masking을 적용한 DQN 구현' },
                  { text: '시뮬레이션 사전 학습 후 15분 주기 Online Learning 파이프라인 구축' },
                  { text: '외기온도 기반 냉난방 모드 자동 전환 로직 설계' },
                  { text: '쾌적 범위를 벗어나면 강제로 켜고 끄는 안전장치 구현' },
                  { text: 'Airflow 기반 학습·제어 자동화 구축' },
                  { text: 'PostgreSQL 기반 학습 데이터 운영 구조 설계' },
                ]}
                achievements={[
                  { text: '실외기 전력 사용량 15.1% 절감 (57.8 → 49.1 kWh/일)', highlight: true },
                  { text: '외기온도가 비슷한 날끼리 비교해 절감 효과 검증' },
                  { text: '실내기 15대 자동 제어 운영' },
                ]}
                techStack="PyTorch, RL(DQN), BentoML, MLflow, Airflow"
              />

              <ProjectCard
                num={8}
                title="LLM 기반 건물 에너지 분석 챗봇 (Solution Summary Agent)"
                period="2025.07 ~ 2025.10"
                role="SQL Agent 아키텍처 및 API 개발"
                contribution="40%"
                overview="비개발자가 자연어만으로 건물 에너지 데이터를 조회·분석할 수 있는 멀티턴 대화형 에이전트 개발"
                tasks={[
                  { text: 'LangGraph 기반 SQL Agent 아키텍처 설계' },
                  { text: '"6월도"처럼 줄여 말해도 앞 질문을 이어 이해하는 대화 흐름 구현' },
                  { text: '조회·예측·웹 검색 도구 3종을 질문에 맞게 고르는 Tool Calling 구현' },
                  { text: 'SELECT만 허용하고 테이블 7개, 쿼리 60초로 제한해 운영 DB 보호' },
                  { text: '데이터를 분석하고 절감 방법을 찾아 주는 솔루션 요약 에이전트 개발' },
                  { text: 'FastAPI 기반 세션 관리 및 REST API 개발' },
                  { text: 'LangSmith로 모은 오류 사례로 프롬프트 개선' },
                ]}
                achievements={[
                  { text: '비개발자가 SQL 없이 집계·비교 분석', highlight: true },
                  { text: 'SQL과 표를 함께 보여 줘 사용자가 답을 검증' },
                  { text: '운영 중 오류 사례를 반영해 안정성 강화' },
                ]}
                techStack="LangGraph, LangChain, LangSmith, GPT-4o, FastAPI"
              />
            </div>
          </li>

          <li className="relative">
            <span className="absolute -left-[calc(2rem+5px)] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-500 ring-4 ring-white dark:ring-slate-950" />
            <p className="font-mono text-xs font-medium text-accent-600 dark:text-accent-400">2023.05 ~ 2024.06</p>
            <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">라임솔루션</h3>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">Data Analyst</p>

            <div className="mt-6 space-y-5">
              <ProjectCard
                num={9}
                title="저수지 수위 예측 서비스 (Reservoir Level Prediction Service)"
                period="2023.07 ~ 2024.01"
                role="데이터 분석 및 예측 API 개발"
                contribution="40%"
                overview="12시간 뒤 저수지 수위를 예측해 주민 대피와 수문 조작 판단을 돕는 공공 서비스 개발"
                tasks={[
                  { text: '상관 분석으로 강우와 수위 사이 1~2시간 지연 발견' },
                  { text: '지연을 반영한 시계열 Lag 피처 설계' },
                  { text: 'Hampel Filter와 선형 보간 기반 전처리 파이프라인 구축' },
                  { text: 'AutoML과 DLinear 두 모델로 예측 구조 설계' },
                  { text: 'FastAPI 기반 실시간 예측 API 개발' },
                  { text: 'JavaScript로 대시보드 화면 일부 개발' },
                ]}
                achievements={[
                  { text: '12시간 앞선 수위 예측', highlight: true },
                  { text: '주민 대피 가능 시간 확보에 기여' },
                  { text: '수문 조작 의사결정 자동화 기반 마련' },
                ]}
                techStack="Python, AutoML, DLinear, FastAPI"
              />
            </div>
          </li>
        </ol>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 px-5 py-10 sm:px-8 print:hidden dark:border-slate-800">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm text-slate-500 dark:text-slate-400">이재복 · j_be_@naver.com · 010-6426-9707</p>
        <a href="#top" className="text-sm font-medium text-slate-500 hover:text-accent-600 dark:text-slate-400 dark:hover:text-accent-400">
          맨 위로 ↑
        </a>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header />
      <main>
        <Hero />
        <TechSummary />
        <CareerHistory />
      </main>
      <Footer />
    </div>
  )
}
