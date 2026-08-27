"use client";

import { useMemo, useState } from "react";
import {
  HOLLAND_QUESTIONS,
  JOBS_DATA,
  VALUE_KEYS,
  HollandType,
  ValueKey,
  JobData,
} from "./data";

type Stage = "home" | "test" | "balance" | "results" | "roadmap" | "progress";
type Answers = Record<number, { type: HollandType; value: number }>;
type Weights = Record<ValueKey, number>;

const RESPONSE_LABELS = ["전혀 아니다", "아니다", "보통", "그렇다", "매우 그렇다"];

function calculateHolland(answers: Answers) {
  const scores: Record<HollandType, number> = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  Object.values(answers).forEach((a) => {
    scores[a.type] += a.value;
  });
  return scores;
}

function getTopCodes(answers: Answers) {
  const scores = calculateHolland(answers);
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  return sorted[0][0] + sorted[1][0];
}

function getRecommendedJobs(answers: Answers, weights: Weights) {
  const userVec = [weights["돈"], weights["워라밸"], weights["문화"], weights["근무지"], weights["안정성"]];
  const topCode = getTopCodes(answers);

  const results = Object.entries(JOBS_DATA).map(([name, job]) => {
    const jobVec = [job.money, job.wlb, job.culture, job.location, job.stability];
    const distance = Math.sqrt(
      userVec.reduce((sum, v, i) => sum + (v - jobVec[i]) ** 2, 0)
    );
    const codeMatch =
      (topCode[0] && job.code.includes(topCode[0]) ? 10 : 0) +
      (topCode[1] && job.code.includes(topCode[1]) ? 5 : 0);
    const score = 100 - distance + codeMatch;
    return { name, score, ...job };
  });

  return results.sort((a, b) => b.score - a.score).slice(0, 5);
}

export default function Page() {
  const [stage, setStage] = useState<Stage>("home");
  const [answers, setAnswers] = useState<Answers>({});
  const [currentQ, setCurrentQ] = useState(0);
  const [weights, setWeights] = useState<Weights>({
    돈: 20, 워라밸: 20, 문화: 20, 근무지: 20, 안정성: 20,
  });
  const [selectedJob, setSelectedJob] = useState<number | null>(null);
  const [savedResultsCount] = useState(0);

  const recommended = useMemo(
    () => (Object.keys(answers).length ? getRecommendedJobs(answers, weights) : []),
    [answers, weights]
  );
  const topCode = Object.keys(answers).length ? getTopCodes(answers) : "-";
  const totalWeight = VALUE_KEYS.reduce((s, k) => s + weights[k], 0);

  function selectAnswer(id: number, type: HollandType, value: number) {
    setAnswers((prev) => ({ ...prev, [id]: { type, value } }));
    if (currentQ < HOLLAND_QUESTIONS.length - 1) {
      setCurrentQ((q) => q + 1);
    }
  }

  return (
    <div>
      <Sidebar stage={stage} currentQ={currentQ} totalWeight={totalWeight} />
      <div>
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
            onNext={() => setStage("results")}
          />
        )}
        {stage === "results" && (
          <ResultsStage
            topCode={topCode}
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
            topCode={topCode}
            recommendedCount={recommended.length}
            savedCount={savedResultsCount}
            answeredCount={Object.keys(answers).length}
            onHome={() => setStage("home")}
          />
        )}
      </div>
    </div>
  );
}

function Sidebar({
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
    <div className="mb-6 flex items-center justify-between text-sm text-slate-500">
      <div className="font-bold text-navy">🧭 Career Compass Pro</div>
      <div className="cc-badge">
        {labelMap[stage]}
        {stage === "test" && ` · ${currentQ + 1}/36`}
        {stage === "balance" && ` · ${totalWeight}/100`}
      </div>
    </div>
  );
}

function Home({ onStart, onProgress }: { onStart: () => void; onProgress: () => void }) {
  return (
    <div>
      <div className="cc-hero mb-5">
        <h1>🧭 Career Compass Pro</h1>
        <p>충북 청년을 위한 데이터 기반 진로 탐색 플랫폼</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="cc-step-card">
          <div className="cc-step-num">STEP 1</div>
          <h4>🔎 홀란드 검사</h4>
          <small>36개 문항으로 적성 유형 진단</small>
        </div>
        <div className="cc-step-card">
          <div className="cc-step-num">STEP 2</div>
          <h4>⚖️ 가치관 진단</h4>
          <small>100점을 5가지 기준에 배분</small>
        </div>
        <div className="cc-step-card">
          <div className="cc-step-num">STEP 3</div>
          <h4>🗺️ 커리어 로드맵</h4>
          <small>맞춤 대학·직업 가이드 제공</small>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <button className="cc-btn cc-btn-primary w-full" onClick={onStart}>
          검사 시작하기
        </button>
        <button className="cc-btn w-full" onClick={onProgress}>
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

  return (
    <div>
      <span className="cc-badge">STEP 1 · 홀란드 적성 진단</span>

      <div className="flex items-center gap-3 mt-3">
        <div className="cc-progress-track flex-1">
          <div className="cc-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <span className="text-xs text-slate-500 whitespace-nowrap">{currentQ + 1} / 36</span>
      </div>

      <div className="cc-question mt-4">
        {q.emoji}&nbsp; {q.text}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[1, 2, 3, 4, 5].map((val, i) => (
          <button
            key={val}
            className="cc-btn w-full text-sm"
            onClick={() => onAnswer(q.id, q.type, val)}
          >
            {RESPONSE_LABELS[i]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6 items-center">
        <button
          className="cc-btn"
          onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
        >
          ← 이전
        </button>
        <div />
        {currentQ === HOLLAND_QUESTIONS.length - 1 ? (
          <button className="cc-btn cc-btn-primary w-full" onClick={onNext}>
            다음 단계 →
          </button>
        ) : (
          <div />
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
  return (
    <div>
      <span className="cc-badge">STEP 2 · 가치관 밸런스</span>
      <h3 className="text-lg font-bold text-navy mt-2 mb-4">
        100점을 5가지 기준에 배분해보세요
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="cc-card md:col-span-2 space-y-4">
          {VALUE_KEYS.map((key) => (
            <div key={key}>
              <div className="flex justify-between text-sm font-semibold text-navy mb-1">
                <span>{key}</span>
                <span>{weights[key]}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={weights[key]}
                className="cc-slider"
                onChange={(e) =>
                  setWeights({ ...weights, [key]: Number(e.target.value) })
                }
              />
            </div>
          ))}
        </div>

        <div className="cc-card h-fit">
          <div className="text-xs font-semibold text-slate-500 mb-1">총 배분</div>
          <div className="text-2xl font-extrabold text-navy mb-2">{total} / 100</div>
          {total === 100 ? (
            <div className="text-sm font-semibold text-green-600">✅ 배분 완료</div>
          ) : (
            <div className="text-sm font-semibold text-amber-600">
              ⚠️ {100 - total}점 남음
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <button className="cc-btn" onClick={onBack}>
          ← 이전
        </button>
        <button
          className="cc-btn cc-btn-primary w-full"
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
  topCode,
  weights,
  recommended,
  onSelect,
}: {
  topCode: string;
  weights: Weights;
  recommended: (JobData & { name: string; score: number })[];
  onSelect: (idx: number) => void;
}) {
  const sortedWeights = [...VALUE_KEYS].sort((a, b) => weights[b] - weights[a]).slice(0, 3);

  return (
    <div>
      <span className="cc-badge">분석 결과</span>
      <h2 className="text-2xl font-extrabold text-navy mt-2 mb-4">
        진단이 완료되었습니다
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="cc-card">
          <div className="text-xs font-semibold text-slate-500">홀란드 유형</div>
          <div className="text-2xl font-extrabold text-navy mt-1">{topCode}형</div>
        </div>
        <div className="cc-card">
          <div className="text-xs font-semibold text-slate-500 mb-1">가치관 우선순위</div>
          {sortedWeights.map((key, i) => (
            <div key={key} className="flex justify-between py-0.5 text-sm">
              <span>{i + 1}. {key}</span>
              <b>{weights[key]}점</b>
            </div>
          ))}
        </div>
      </div>

      <hr className="my-5 border-border" />
      <h3 className="text-lg font-bold text-navy mb-3">추천 직업 TOP 5</h3>

      <div className="space-y-2">
        {recommended.map((job, idx) => (
          <button
            key={job.name}
            className="cc-btn w-full flex items-center justify-start text-left"
            onClick={() => onSelect(idx)}
          >
            <span className="cc-job-rank">{idx + 1}</span>
            <span className="font-semibold">{job.name}</span>
            <span className="text-slate-500 ml-2">· {job.region} · {job.salary}</span>
          </button>
        ))}
      </div>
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
      <span className="cc-badge">커리어 로드맵</span>
      <h2 className="text-2xl font-extrabold text-navy mt-2">{job.name}</h2>
      <p className="text-sm text-slate-500 mb-4">
        {job.company} · {job.region} · 연봉 {job.salary}
      </p>

      <hr className="my-4 border-border" />
      <h4 className="font-bold text-navy mb-2">고교 선택과목</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="cc-card">
          <div className="font-semibold text-sm mb-1">일반선택</div>
          <ul className="text-sm list-disc list-inside space-y-0.5">
            {job.high_general.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
        <div className="cc-card">
          <div className="font-semibold text-sm mb-1">진로선택</div>
          <ul className="text-sm list-disc list-inside space-y-0.5">
            {job.high_career.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </div>

      <hr className="my-4 border-border" />
      <h4 className="font-bold text-navy mb-2">대학 단계</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="cc-card space-y-3">
          <div>
            <div className="font-semibold text-sm mb-1">추천 전공</div>
            <ul className="text-sm list-disc list-inside space-y-0.5">
              {job.majors.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
          <div>
            <div className="font-semibold text-sm mb-1">추천 대학</div>
            <ul className="text-sm list-disc list-inside space-y-0.5">
              {job.universities.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </div>
        <div className="cc-card space-y-3">
          <div>
            <div className="font-semibold text-sm mb-1">필수 자격증</div>
            <ul className="text-sm list-disc list-inside space-y-0.5">
              {job.certificates.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
          <div>
            <div className="font-semibold text-sm mb-1">충북 인턴십</div>
            <ul className="text-sm list-disc list-inside space-y-0.5">
              {job.internships.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </div>
      </div>

      <hr className="my-4 border-border" />
      <h4 className="font-bold text-navy mb-2">4년 대학 커리큘럼</h4>
      <div>
        <div className="flex gap-1">
          {yearKeys.map((year) => (
            <button
              key={year}
              className={`cc-tab ${activeTab === year ? "active" : ""}`}
              onClick={() => setActiveTab(year)}
            >
              {year}
            </button>
          ))}
        </div>
        <div className="cc-tab-panel">
          <ul className="text-sm space-y-1">
            {job.curriculum[activeTab].map((c) => (
              <li key={c}>✓ {c}</li>
            ))}
          </ul>
        </div>
      </div>

      <hr className="my-4 border-border" />
      <h4 className="font-bold text-navy mb-2">커리어 단계별 로드맵</h4>
      <div className="space-y-2">
        {job.steps.map((step, i) => (
          <div key={i} className="cc-card !py-2 !px-4 text-sm bg-blue-50 border-blue-200">
            <b>STEP {i + 1}</b> · {step}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <button className="cc-btn" onClick={onBack}>← 다른 직업 보기</button>
        <button className="cc-btn cc-btn-primary w-full" onClick={onProgress}>
          저장 및 진행 현황 보기
        </button>
      </div>
    </div>
  );
}

function ProgressStage({
  topCode,
  recommendedCount,
  savedCount,
  answeredCount,
  onHome,
}: {
  topCode: string;
  recommendedCount: number;
  savedCount: number;
  answeredCount: number;
  onHome: () => void;
}) {
  const metrics = [
    { label: "홀란드 유형", value: topCode },
    { label: "추천 직업 수", value: String(recommendedCount) },
    { label: "테스트 횟수", value: String(savedCount) },
    { label: "검사 진행률", value: `${answeredCount}/36` },
  ];

  return (
    <div>
      <span className="cc-badge">진행 현황</span>
      <h2 className="text-2xl font-extrabold text-navy mt-2 mb-4">진로 탐색 현황</h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="cc-card text-center">
            <div className="text-xs font-semibold text-slate-500">{m.label}</div>
            <div className="text-xl font-extrabold text-navy mt-1">{m.value}</div>
          </div>
        ))}
      </div>

      <button className="cc-btn mt-6" onClick={onHome}>
        홈으로
      </button>
    </div>
  );
}
