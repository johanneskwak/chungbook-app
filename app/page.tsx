"use client";

import { useEffect, useMemo, useState } from "react";
import {
  HOLLAND_QUESTIONS,
  JOBS_DATA,
  VALUE_KEYS,
  HollandType,
  ValueKey,
  JobData,
} from "./data";
import {
  CompassIcon,
  CompassWatermark,
  ClockIcon,
  SlidersIcon,
  RouteIcon,
  CheckIcon,
  HollandIcon,
} from "./icons";

type Stage = "home" | "test" | "balance" | "results" | "roadmap" | "progress";
type Answers = Record<number, { type: HollandType; value: number }>;
type Weights = Record<ValueKey, number>;

const RESPONSE_LABELS = ["전혀 아니다", "아니다", "보통", "그렇다", "매우 그렇다"];
const HOLLAND_TYPE_NAMES: Record<HollandType, string> = {
  R: "실재형", I: "탐구형", A: "예술형", S: "사회형", E: "진취형", C: "관습형",
};
const HOLLAND_ORDER: HollandType[] = ["R", "I", "A", "S", "E", "C"];
const STORAGE_KEY = "career-compass-state-v1";

interface PersistedState {
  answers: Answers;
  currentQ: number;
  weights: Weights;
  stage: Stage;
  selectedJob: number | null;
  savedResultsCount: number;
}

function calculateHolland(answers: Answers) {
  const scores: Record<HollandType, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  Object.values(answers).forEach((a) => {
    scores[a.type] += a.value;
  });
  return scores;
}

/** Returns the sorted type list plus whether the top result is a clean, undifferentiated tie. */
function getTypeProfile(answers: Answers) {
  const scores = calculateHolland(answers);
  const sorted = HOLLAND_ORDER
    .map((t) => [t, scores[t]] as [HollandType, number])
    .sort((a, b) => b[1] - a[1]);
  const maxScore = sorted[0][1];
  const topTypes = sorted.filter(([, v]) => v === maxScore).map(([t]) => t);
  const spread = maxScore - sorted[sorted.length - 1][1];
  const undifferentiated = topTypes.length >= 2 || spread <= 2;
  return { scores, sorted, topTypes, undifferentiated };
}

function getRecommendedJobs(answers: Answers, weights: Weights) {
  const userVec = [weights["돈"], weights["워라밸"], weights["문화"], weights["근무지"], weights["안정성"]];
  const { topTypes } = getTypeProfile(answers);

  const results = Object.entries(JOBS_DATA).map(([name, job]) => {
    const jobVec = [job.money, job.wlb, job.culture, job.location, job.stability];
    const distance = Math.sqrt(
      userVec.reduce((sum, v, i) => sum + (v - jobVec[i]) ** 2, 0)
    );
    const codeMatch = topTypes.reduce(
      (bonus, t, i) => bonus + (job.code.includes(t) ? Math.max(10 - i * 5, 3) : 0),
      0
    );
    const score = 100 - distance + codeMatch;
    return { name, score, ...job };
  });

  return results.sort((a, b) => b.score - a.score).slice(0, 5);
}

/** Competition ranking (1224-style): ties share a rank. */
function rankWeights(weights: Weights) {
  const sorted = [...VALUE_KEYS].sort((a, b) => weights[b] - weights[a]);
  return sorted.map((key, i) => {
    const rank = 1 + sorted.filter((k) => weights[k] > weights[key]).length;
    const tied = sorted.filter((k) => weights[k] === weights[key]).length > 1;
    return { key, value: weights[key], rank, tied };
  });
}

export default function Page() {
  const [stage, setStage] = useState<Stage>("home");
  const [answers, setAnswers] = useState<Answers>({});
  const [currentQ, setCurrentQ] = useState(0);
  const [weights, setWeights] = useState<Weights>({
    돈: 20, 워라밸: 20, 문화: 20, 근무지: 20, 안정성: 20,
  });
  const [selectedJob, setSelectedJob] = useState<number | null>(null);
  const [savedResultsCount, setSavedResultsCount] = useState(0);
  const [hydrated, setHydrated] = useState(false);

  // Restore progress after a refresh.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved: PersistedState = JSON.parse(raw);
        setAnswers(saved.answers ?? {});
        setCurrentQ(saved.currentQ ?? 0);
        setWeights(saved.weights ?? { 돈: 20, 워라밸: 20, 문화: 20, 근무지: 20, 안정성: 20 });
        setStage(saved.stage ?? "home");
        setSelectedJob(saved.selectedJob ?? null);
        setSavedResultsCount(saved.savedResultsCount ?? 0);
      }
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  // Persist on every change, once initial restore is done.
  useEffect(() => {
    if (!hydrated) return;
    const state: PersistedState = { answers, currentQ, weights, stage, selectedJob, savedResultsCount };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [hydrated, answers, currentQ, weights, stage, selectedJob, savedResultsCount]);

  const recommended = useMemo(
    () => (Object.keys(answers).length ? getRecommendedJobs(answers, weights) : []),
    [answers, weights]
  );
  const typeProfile = useMemo(() => getTypeProfile(answers), [answers]);
  const totalWeight = VALUE_KEYS.reduce((s, k) => s + weights[k], 0);

  function selectAnswer(id: number, type: HollandType, value: number) {
    setAnswers((prev) => ({ ...prev, [id]: { type, value } }));
    if (currentQ < HOLLAND_QUESTIONS.length - 1) {
      setCurrentQ((q) => q + 1);
    }
  }

  function completeAndShowResults() {
    setSavedResultsCount((c) => c + 1);
    setStage("results");
  }

  function resetAll() {
    setAnswers({});
    setCurrentQ(0);
    setWeights({ 돈: 20, 워라밸: 20, 문화: 20, 근무지: 20, 안정성: 20 });
    setSelectedJob(null);
    setStage("home");
  }

  return (
    <div>
      <TopBar stage={stage} currentQ={currentQ} totalWeight={totalWeight} />
      <main>
        {stage === "home" && <Home onStart={() => setStage("test")} onProgress={() => setStage("progress")} />}
        {stage === "test" && (
          <TestStage
            currentQ={currentQ}
            setCurrentQ={setCurrentQ}
            onAnswer={selectAnswer}
            onNext={() => setStage("balance")}
          />
        )}
        {stage === "balance" && (
          <BalanceStage
            weights={weights}
            setWeights={setWeights}
            total={totalWeight}
            onBack={() => setStage("test")}
            onNext={completeAndShowResults}
          />
        )}
        {stage === "results" && (
          <ResultsStage
            typeProfile={typeProfile}
            weights={weights}
            recommended={recommended}
            onSelect={(idx) => {
              setSelectedJob(idx);
              setStage("roadmap");
            }}
          />
        )}
        {stage === "roadmap" && selectedJob !== null && recommended[selectedJob] && (
          <RoadmapStage
            job={recommended[selectedJob]}
            onBack={() => setStage("results")}
            onProgress={() => setStage("progress")}
          />
        )}
        {stage === "progress" && (
          <ProgressStage
            topLabel={typeProfile.undifferentiated ? "혼합형" : typeProfile.topTypes[0] + typeProfile.sorted[1][0]}
            recommendedCount={recommended.length}
            savedCount={savedResultsCount}
            answeredCount={Object.keys(answers).length}
            onHome={() => setStage("home")}
            onReset={resetAll}
          />
        )}
      </main>
    </div>
  );
}

function TopBar({
  stage,
  currentQ,
  totalWeight,
}: {
  stage: Stage;
  currentQ: number;
  totalWeight: number;
}) {
  const labelMap: Record<Stage, string> = {
    home: "홈",
    test: "홀란드 검사",
    balance: "가치관 게임",
    results: "결과 분석",
    roadmap: "로드맵 보기",
    progress: "진행 현황",
  };
  return (
    <div className="mb-10 flex items-center justify-between">
      <div className="cc-logo-row">
        <CompassIcon size={22} />
        Career Compass Pro
      </div>
      <div className="cc-badge">
        {labelMap[stage]}
        {stage === "test" && ` · ${currentQ + 1}/36`}
        {stage === "balance" && ` · ${totalWeight}/100`}
      </div>
    </div>
  );
}

function Home({ onStart, onProgress }: { onStart: () => void; onProgress: () => void }) {
  const steps: { num: string; icon: React.ReactNode; title: string; desc: string }[] = [
    { num: "01", icon: <ClockIcon />, title: "홀란드 검사", desc: "36개 문항으로 적성 유형을 진단합니다" },
    { num: "02", icon: <SlidersIcon />, title: "가치관 밸런스", desc: "100점을 5가지 기준에 배분합니다" },
    { num: "03", icon: <RouteIcon />, title: "커리어 로드맵", desc: "맞춤 대학·직업 가이드를 제공합니다" },
  ];

  return (
    <div>
      <div className="cc-hero">
        <CompassWatermark />
        <div className="cc-kicker">충청권(충북·대전·세종) 진로 탐색</div>
        <h1>
          천천히, 그러나<br />분명하게 자라는 길
        </h1>
        <p>
          데이터로 나를 이해하고, 충북을 중심으로 한 충청권의 대학·직업으로 이어지는 나만의 로드맵을
          완성합니다.
        </p>
      </div>

      <div className="mt-10">
        {steps.map((s) => (
          <div key={s.num} className="cc-timeline-item">
            <span className="cc-timeline-num">{s.num}</span>
            {s.icon}
            <span className="cc-timeline-title">{s.title}</span>
            <span className="cc-timeline-desc">{s.desc}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-4 mt-8">
        <button className="cc-btn cc-btn-primary" onClick={onStart}>
          검사 시작하기
        </button>
        <button className="cc-btn" onClick={onProgress}>
          진행 현황 보기
        </button>
      </div>
    </div>
  );
}

function TestStage({
  currentQ,
  setCurrentQ,
  onAnswer,
  onNext,
}: {
  currentQ: number;
  setCurrentQ: (n: number) => void;
  onAnswer: (id: number, type: HollandType, value: number) => void;
  onNext: () => void;
}) {
  const q = HOLLAND_QUESTIONS[currentQ];
  const progress = ((currentQ + 1) / HOLLAND_QUESTIONS.length) * 100;
  const questionHeadingId = `question-${q.id}`;

  return (
    <div>
      <h1 className="sr-only">홀란드 적성 진단 — 문항 {currentQ + 1}</h1>
      <div className="flex justify-between items-baseline mb-4">
        <div className="cc-kicker">Step 01 · 홀란드 적성 진단</div>
        <div className="text-sm font-semibold" style={{ color: "var(--ink-soft)" }}>
          {String(currentQ + 1).padStart(2, "0")} / 36
        </div>
      </div>
      <div
        className="cc-progress-track mb-10"
        role="progressbar"
        aria-valuenow={currentQ + 1}
        aria-valuemin={1}
        aria-valuemax={HOLLAND_QUESTIONS.length}
        aria-label="검사 진행률"
      >
        <div className="cc-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="flex flex-col gap-6 py-2 mb-10">
        <HollandIcon type={q.type} size={32} />
        <p id={questionHeadingId} className="cc-question max-w-xl">{q.text}</p>
      </div>

      <fieldset className="flex gap-2 flex-wrap sm:flex-nowrap border-0 p-0 m-0" aria-labelledby={questionHeadingId}>
        <legend className="sr-only">{q.text}</legend>
        {[1, 2, 3, 4, 5].map((val, i) => (
          <label key={val} className="cc-response-label">
            <input
              type="radio"
              name={questionHeadingId}
              value={val}
              className="sr-only cc-response-input"
              onChange={() => onAnswer(q.id, q.type, val)}
            />
            <span className="cc-response">{RESPONSE_LABELS[i]}</span>
          </label>
        ))}
      </fieldset>

      <div className="flex justify-between items-center mt-8">
        {currentQ > 0 ? (
          <button
            className="cc-btn-plain"
            onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
          >
            ← 이전 질문
          </button>
        ) : (
          <span className="text-sm font-semibold" style={{ color: "var(--ink-soft)" }}>
            첫 번째 질문입니다
          </span>
        )}
        {currentQ === HOLLAND_QUESTIONS.length - 1 && (
          <button className="cc-btn cc-btn-primary" onClick={onNext}>
            다음 단계 →
          </button>
        )}
      </div>
    </div>
  );
}

function BalanceStage({
  weights,
  setWeights,
  total,
  onBack,
  onNext,
}: {
  weights: Weights;
  setWeights: (w: Weights) => void;
  total: number;
  onBack: () => void;
  onNext: () => void;
}) {
  const over = total > 100;
  return (
    <div>
      <h1 className="cc-kicker mb-3" style={{ fontSize: 13 }}>Step 02 · 가치관 밸런스</h1>
      <p className="text-2xl font-black mb-8">100점을 5가지 기준에 배분해보세요</p>

      <div className="flex flex-col md:flex-row gap-10">
        <div className="flex-1 flex flex-col gap-6">
          {VALUE_KEYS.map((key) => (
            <div key={key} className="cc-slider-row">
              <div className="cc-slider-label">
                <label htmlFor={`slider-${key}`}>{key}</label>
                <span>{weights[key]}</span>
              </div>
              <input
                id={`slider-${key}`}
                type="range"
                min={0}
                max={100}
                value={weights[key]}
                className="cc-slider"
                aria-label={`${key} 배분 비율`}
                aria-valuetext={`${weights[key]}점`}
                style={{
                  background: `linear-gradient(to right, var(--forest) ${weights[key]}%, var(--line) ${weights[key]}%)`,
                }}
                onChange={(e) =>
                  setWeights({ ...weights, [key]: Number(e.target.value) })
                }
              />
            </div>
          ))}
        </div>

        <div className="md:w-56 md:pl-8 md:border-l flex flex-col gap-2" style={{ borderColor: "var(--line)" }}>
          <div className="cc-stat-label" style={{ marginBottom: 0 }}>총 배분</div>
          <div>
            <span className="cc-stat-value">{total}</span>
            <span className="text-base font-semibold" style={{ color: "var(--ink-soft)" }}> / 100</span>
          </div>
          {total === 100 ? (
            <div className="flex items-center gap-1.5 mt-1">
              <CheckIcon />
              <span className="text-sm font-bold" style={{ color: "var(--forest)" }}>배분 완료</span>
            </div>
          ) : over ? (
            <div className="text-sm font-bold mt-1" style={{ color: "#b3452f" }}>
              {total - 100}점 초과했습니다. 점수를 {total - 100}점 줄여주세요.
            </div>
          ) : (
            <div className="text-sm font-bold mt-1" style={{ color: "var(--gold)" }}>
              {100 - total}점 남았습니다
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-4 mt-10">
        <button className="cc-btn" onClick={onBack}>
          ← 이전
        </button>
        <button
          className="cc-btn cc-btn-primary"
          disabled={total !== 100}
          onClick={onNext}
        >
          결과 분석 →
        </button>
      </div>
    </div>
  );
}

function ResultsStage({
  typeProfile,
  weights,
  recommended,
  onSelect,
}: {
  typeProfile: ReturnType<typeof getTypeProfile>;
  weights: Weights;
  recommended: (JobData & { name: string; score: number })[];
  onSelect: (idx: number) => void;
}) {
  const { sorted, topTypes, undifferentiated } = typeProfile;
  const maxScore = sorted[0][1] || 1;
  const rankedWeights = rankWeights(weights);

  return (
    <div>
      <div className="cc-kicker mb-3">진단 결과</div>
      <h1 className="text-2xl font-black mb-8">당신의 이야기가 완성되었습니다</h1>

      <div className="flex flex-col sm:flex-row border-t border-b" style={{ borderColor: "var(--line)" }}>
        <div className="cc-stat" style={{ flex: 1 }}>
          <div className="cc-stat-label">홀란드 유형</div>
          {undifferentiated ? (
            <>
              <div className="text-2xl font-black" style={{ color: "var(--forest)" }}>혼합형</div>
              <p className="text-xs mt-2 font-semibold leading-relaxed" style={{ color: "var(--ink-soft)" }}>
                응답이 {topTypes.map((t) => HOLLAND_TYPE_NAMES[t]).join(", ")}에 고르게 나타나
                하나의 유형으로 뚜렷하게 갈리지 않았습니다.
              </p>
            </>
          ) : (
            <div className="text-4xl font-black" style={{ color: "var(--forest)" }}>
              {topTypes[0]}{sorted[1][0]}
              <span className="text-xl font-bold" style={{ color: "var(--ink-soft)" }}>형</span>
            </div>
          )}
        </div>
        <div className="cc-stat" style={{ flex: 1.4, borderRight: "none" }}>
          <div className="cc-stat-label">가치관 우선순위</div>
          <div className="flex flex-col gap-1.5">
            {rankedWeights.map((w) => (
              <div key={w.key} className="flex justify-between text-sm">
                <span className="font-semibold">
                  {w.tied ? `공동 ${w.rank}위` : `${w.rank}위`} · {w.key}
                </span>
                <span className="font-extrabold" style={{ color: "var(--gold)" }}>{w.value}점</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8">
        <div className="cc-stat-label" style={{ marginBottom: 12 }}>RIASEC 6개 유형 점수</div>
        <div className="flex flex-col gap-2.5">
          {HOLLAND_ORDER.map((t) => {
            const score = typeProfile.scores[t];
            const pct = Math.max((score / (maxScore || 1)) * 100, 3);
            return (
              <div key={t} className="flex items-center gap-3">
                <span className="text-xs font-bold w-16 flex-shrink-0" style={{ color: "var(--ink-soft)" }}>
                  {HOLLAND_TYPE_NAMES[t]}
                </span>
                <div className="flex-1" style={{ height: 6, background: "var(--line)", borderRadius: 999 }}>
                  <div
                    style={{
                      height: 6,
                      width: `${pct}%`,
                      background: topTypes.includes(t) ? "var(--forest)" : "var(--line)",
                      borderRadius: 999,
                      border: topTypes.includes(t) ? "none" : "1px solid var(--ink-soft)",
                    }}
                  />
                </div>
                <span className="text-xs font-bold w-6 text-right" style={{ color: "var(--ink-soft)" }}>{score}</span>
              </div>
            );
          })}
        </div>
      </div>

      <h2 className="text-lg font-black mt-10 mb-1">추천 직업 TOP 5</h2>

      <div>
        {recommended.map((job, idx) => (
          <button key={job.name} className="cc-job-row" onClick={() => onSelect(idx)}>
            <span className="cc-job-rank">{String(idx + 1).padStart(2, "0")}</span>
            <span className="cc-job-name">{job.name}</span>
            <span className="cc-job-meta">{job.region}</span>
            <span className="cc-job-meta" style={{ width: 80, textAlign: "right" }}>{job.salary}</span>
          </button>
        ))}
      </div>
      <p className="text-xs mt-3 font-medium" style={{ color: "var(--ink-soft)" }}>
        * 연봉은 참고용 예시이며 실제 채용 시장, 기업, 경력에 따라 달라질 수 있습니다.
      </p>
    </div>
  );
}

function RoadmapStage({
  job,
  onBack,
  onProgress,
}: {
  job: JobData & { name: string; score: number };
  onBack: () => void;
  onProgress: () => void;
}) {
  const yearKeys = Object.keys(job.curriculum);
  const [activeTab, setActiveTab] = useState(yearKeys[0]);

  return (
    <div>
      <div className="cc-kicker mb-2">커리어 로드맵</div>
      <h1 className="text-3xl font-black">{job.name}</h1>
      <p className="text-sm font-semibold mt-2 mb-1" style={{ color: "var(--ink-soft)" }}>
        {job.company} · {job.region} · 연봉 {job.salary}
      </p>
      <p className="text-xs font-medium mb-2" style={{ color: "var(--ink-soft)" }}>
        * 연봉은 참고용 예시이며 실제와 다를 수 있습니다.
      </p>

      <hr className="cc-rule my-8" />
      <h2 className="text-lg font-black mb-5">고교 선택과목</h2>
      <div className="flex gap-14 flex-col sm:flex-row">
        <div className="flex-1">
          <div className="cc-stat-label">일반선택</div>
          <div className="flex flex-col gap-2 text-sm font-semibold">
            {job.high_general.map((s) => <div key={s}>{s}</div>)}
          </div>
        </div>
        <div className="flex-1">
          <div className="cc-stat-label">진로선택</div>
          <div className="flex flex-col gap-2 text-sm font-semibold">
            {job.high_career.map((s) => <div key={s}>{s}</div>)}
          </div>
        </div>
      </div>

      <hr className="cc-rule my-8" />
      <h2 className="text-lg font-black mb-5">대학 단계</h2>
      <div className="flex gap-14 flex-col sm:flex-row">
        <div className="flex-1 flex flex-col gap-6">
          <div>
            <div className="cc-stat-label">추천 전공</div>
            <div className="flex flex-col gap-2 text-sm font-semibold">
              {job.majors.map((s) => <div key={s}>{s}</div>)}
            </div>
          </div>
          <div>
            <div className="cc-stat-label">추천 대학</div>
            <div className="flex flex-col gap-2 text-sm font-semibold">
              {job.universities.map((s) => <div key={s}>{s}</div>)}
            </div>
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-6">
          <div>
            <div className="cc-stat-label">관련 자격</div>
            <div className="flex flex-col gap-2 text-sm font-semibold">
              {job.certificates.map((s) => <div key={s}>{s}</div>)}
            </div>
          </div>
          <div>
            <div className="cc-stat-label">추천 경험</div>
            <div className="flex flex-col gap-2 text-sm font-semibold">
              {job.experience.map((s) => <div key={s}>{s}</div>)}
            </div>
          </div>
          <div>
            <div className="cc-stat-label">충북 인턴십</div>
            <div className="flex flex-col gap-2 text-sm font-semibold">
              {job.internships.map((s) => <div key={s}>{s}</div>)}
            </div>
          </div>
        </div>
      </div>

      <hr className="cc-rule my-8" />
      <h2 className="text-lg font-black mb-5">4년 대학 커리큘럼</h2>
      <div className="cc-tab-bar mb-5" role="tablist" aria-label="학년별 커리큘럼">
        {yearKeys.map((year) => (
          <button
            key={year}
            role="tab"
            aria-selected={activeTab === year}
            aria-controls={`panel-${year}`}
            id={`tab-${year}`}
            className={`cc-tab ${activeTab === year ? "active" : ""}`}
            onClick={() => setActiveTab(year)}
          >
            {year}
          </button>
        ))}
      </div>
      <div
        className="flex flex-col gap-2.5 text-sm font-semibold"
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
      >
        {job.curriculum[activeTab].map((c) => (
          <div key={c} className="flex items-center gap-2.5">
            <CheckIcon size={14} />
            {c}
          </div>
        ))}
      </div>

      <hr className="cc-rule my-8" />
      <h2 className="text-lg font-black mb-1">커리어 단계별 로드맵</h2>
      <div>
        {job.steps.map((step, i) => {
          const [phase, ...rest] = step.split(":");
          return (
            <div key={i} className="flex items-center gap-6 py-4 border-t last:border-b" style={{ borderColor: "var(--line)" }}>
              <span className="text-sm font-bold w-16 flex-shrink-0" style={{ color: "var(--gold)" }}>{phase}</span>
              <span className="text-sm font-semibold">{rest.join(":").trim()}</span>
            </div>
          );
        })}
      </div>

      <div className="flex gap-4 mt-10">
        <button className="cc-btn" onClick={onBack}>← 다른 직업 보기</button>
        <button className="cc-btn cc-btn-primary" onClick={onProgress}>
          진행 현황 보기
        </button>
      </div>
    </div>
  );
}

function ProgressStage({
  topLabel,
  recommendedCount,
  savedCount,
  answeredCount,
  onHome,
  onReset,
}: {
  topLabel: string;
  recommendedCount: number;
  savedCount: number;
  answeredCount: number;
  onHome: () => void;
  onReset: () => void;
}) {
  const metrics = [
    { label: "홀란드 유형", value: answeredCount > 0 ? topLabel : "-" },
    { label: "추천 직업 수", value: String(recommendedCount) },
    { label: "테스트 완료 횟수", value: String(savedCount) },
    { label: "검사 진행률", value: `${answeredCount}/36` },
  ];

  return (
    <div>
      <div className="cc-kicker mb-3">진행 현황</div>
      <h1 className="text-2xl font-black mb-8">지금까지의 탐색 기록</h1>

      <div className="flex border-t border-b flex-col sm:flex-row" style={{ borderColor: "var(--line)" }}>
        {metrics.map((m, i) => (
          <div key={m.label} className="cc-stat" style={{ flex: 1, ...(i === metrics.length - 1 ? { borderRight: "none" } : {}) }}>
            <div className="cc-stat-label">{m.label}</div>
            <div className="cc-stat-value">{m.value}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-4 mt-8">
        <button className="cc-btn cc-btn-primary" onClick={onHome}>
          홈으로
        </button>
        <button className="cc-btn" onClick={onReset}>
          처음부터 다시하기
        </button>
      </div>
    </div>
  );
}
