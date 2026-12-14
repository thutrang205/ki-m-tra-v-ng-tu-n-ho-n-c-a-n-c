import React, { useEffect, useMemo, useState } from 'react';
import {
  QUIZ_QUESTIONS,
  TeacherExpression,
} from './data/quizData';
import { ClassroomBackdrop } from './components/ClassroomBackdrop';
import { TeacherCharacter } from './components/TeacherCharacter';
import { QuestionIllustration } from './components/QuestionIllustration';
import { OptionIcon } from './components/OptionIcon';
import { InteractiveMatching } from './components/InteractiveMatching';
import { InteractiveOrdering } from './components/InteractiveOrdering';
import { QuestionOutcome, SummaryScreen } from './components/SummaryScreen';
import { HomeModal } from './components/HomeModal';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Home,
  Lightbulb,
  Star,
} from 'lucide-react';

const STORAGE_KEY = 'water_explorers_quiz_v1';

interface SavedProgress {
  currentIndex: number;
  score: number;
  outcomes: Record<number, QuestionOutcome>;
  isFinished: boolean;
}

type QuestionPhase = 'answering' | 'wrong' | 'correct';

const CONFETTI_PIECES = [
  { tx: '-70px', ty: '-65px', rot: '-120deg', color: '#fbbf24' },
  { tx: '75px', ty: '-70px', rot: '140deg', color: '#38bdf8' },
  { tx: '-40px', ty: '-90px', rot: '90deg', color: '#34d399' },
  { tx: '45px', ty: '-85px', rot: '-90deg', color: '#f97316' },
  { tx: '-95px', ty: '-30px', rot: '180deg', color: '#60a5fa' },
  { tx: '95px', ty: '-35px', rot: '-160deg', color: '#facc15' },
  { tx: '0px', ty: '-100px', rot: '200deg', color: '#22d3ee' },
];

export default function App() {
  const initialSaved = useMemo<SavedProgress | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as SavedProgress;
      if (
        typeof parsed.currentIndex === 'number' &&
        parsed.currentIndex >= 0 &&
        parsed.currentIndex < QUIZ_QUESTIONS.length &&
        typeof parsed.score === 'number' &&
        parsed.outcomes
      ) {
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  }, []);

  const [currentIndex, setCurrentIndex] = useState<number>(
    initialSaved?.currentIndex ?? 0
  );
  const [score, setScore] = useState<number>(initialSaved?.score ?? 0);
  const [outcomes, setOutcomes] = useState<Record<number, QuestionOutcome>>(
    initialSaved?.outcomes ?? {}
  );
  const [isFinished, setIsFinished] = useState<boolean>(
    initialSaved?.isFinished ?? false
  );

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [matchingMap, setMatchingMap] = useState<Record<string, string>>({});
  const [matchingLockedCorrect, setMatchingLockedCorrect] = useState<string[]>([]);
  const [matchingWrongIds, setMatchingWrongIds] = useState<string[]>([]);
  const [orderIds, setOrderIds] = useState<string[]>(
    currentQuestion.initialOrderIds ?? []
  );

  const [phase, setPhase] = useState<QuestionPhase>('answering');
  const [attempts, setAttempts] = useState<number>(0);
  const [hintsShown, setHintsShown] = useState<number>(0); // 0, 1, or 2
  const [showHintInBubble, setShowHintInBubble] = useState<boolean>(false);
  const [lastEarnedPoints, setLastEarnedPoints] = useState<number | null>(null);
  const [celebrateBurstKey, setCelebrateBurstKey] = useState<number>(0);
  const [isHomeOpen, setIsHomeOpen] = useState<boolean>(false);

  useEffect(() => {
    try {
      const payload: SavedProgress = {
        currentIndex,
        score,
        outcomes,
        isFinished,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors in restricted iframes
    }
  }, [currentIndex, score, outcomes, isFinished]);

  const initQuestionState = (
    qIndex: number,
    existingOutcomes: Record<number, QuestionOutcome>
  ) => {
    const q = QUIZ_QUESTIONS[qIndex];
    const done = existingOutcomes[q.id]?.completed;

    setHintsShown(0);
    setShowHintInBubble(false);
    setLastEarnedPoints(null);

    if (done) {
      setPhase('correct');
      setAttempts(existingOutcomes[q.id].attempts);
      if (q.type === 'mcq' || q.type === 'true_false') {
        setSelectedOptionId(q.correctOptionId ?? null);
      } else if (q.type === 'matching' && q.matchingPairs) {
        const solvedMap: Record<string, string> = {};
        q.matchingPairs.forEach((p) => {
          solvedMap[p.id] = p.rightId;
        });
        setMatchingMap(solvedMap);
        setMatchingLockedCorrect(q.matchingPairs.map((p) => p.id));
        setMatchingWrongIds([]);
      } else if (q.type === 'ordering' && q.orderingItems) {
        setOrderIds(
          [...q.orderingItems]
            .sort((a, b) => a.correctOrder - b.correctOrder)
            .map((i) => i.id)
        );
      }
    } else {
      setPhase('answering');
      setAttempts(0);
      setSelectedOptionId(null);
      setMatchingMap({});
      setMatchingLockedCorrect([]);
      setMatchingWrongIds([]);
      setOrderIds(q.initialOrderIds ?? []);
    }
  };

  useEffect(() => {
    if (initialSaved && !initialSaved.isFinished) {
      initQuestionState(initialSaved.currentIndex, initialSaved.outcomes);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleUseHint = () => {
    if (phase === 'correct') return;
    if (hintsShown < currentQuestion.hints.length) {
      setHintsShown((prev) => Math.min(2, prev + 1));
    }
    setShowHintInBubble(true);
    if (phase === 'wrong') {
      setPhase('answering');
    }
  };

  const canCheck = useMemo(() => {
    if (phase === 'correct') return false;
    if (currentQuestion.type === 'mcq' || currentQuestion.type === 'true_false') {
      return selectedOptionId !== null;
    }
    if (currentQuestion.type === 'matching' && currentQuestion.matchingPairs) {
      return Object.keys(matchingMap).length === currentQuestion.matchingPairs.length;
    }
    if (currentQuestion.type === 'ordering') {
      return orderIds.length === 4;
    }
    return false;
  }, [phase, currentQuestion, selectedOptionId, matchingMap, orderIds]);

  const awardQuestionPoints = (attemptCount: number) => {
    if (outcomes[currentQuestion.id]?.completed) return 0;

    const multiplier = attemptCount === 1 ? 1 : attemptCount === 2 ? 0.75 : 0.5;
    const earned = Math.max(1, Math.round(currentQuestion.points * multiplier));

    setScore((prev) => Math.min(100, prev + earned));
    setOutcomes((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        completed: true,
        attempts: attemptCount,
        pointsEarned: earned,
        hintsUsed: hintsShown,
      },
    }));
    setLastEarnedPoints(earned);
    setCelebrateBurstKey((k) => k + 1);
    return earned;
  };

  const handleCheckAnswer = () => {
    if (!canCheck || phase === 'correct') return;

    const nextAttempt = attempts + 1;
    setAttempts(nextAttempt);
    setShowHintInBubble(false);

    if (currentQuestion.type === 'mcq' || currentQuestion.type === 'true_false') {
      if (selectedOptionId === currentQuestion.correctOptionId) {
        setPhase('correct');
        awardQuestionPoints(nextAttempt);
      } else {
        setPhase('wrong');
        if (hintsShown === 0) {
          setHintsShown(1);
        }
      }
      return;
    }

    if (currentQuestion.type === 'matching' && currentQuestion.matchingPairs) {
      const correctIds: string[] = [];
      const wrongIds: string[] = [];
      currentQuestion.matchingPairs.forEach((pair) => {
        if (matchingMap[pair.id] === pair.rightId) {
          correctIds.push(pair.id);
        } else {
          wrongIds.push(pair.id);
        }
      });

      if (wrongIds.length === 0) {
        setMatchingLockedCorrect(correctIds);
        setMatchingWrongIds([]);
        setPhase('correct');
        awardQuestionPoints(nextAttempt);
      } else {
        setMatchingLockedCorrect(correctIds);
        setMatchingWrongIds(wrongIds);
        setPhase('wrong');
        if (hintsShown === 0) {
          setHintsShown(1);
        }
      }
      return;
    }

    if (currentQuestion.type === 'ordering' && currentQuestion.orderingItems) {
      const isAllCorrect = orderIds.every((id, idx) => {
        const item = currentQuestion.orderingItems!.find((i) => i.id === id);
        return item && item.correctOrder === idx + 1;
      });

      if (isAllCorrect) {
        setPhase('correct');
        awardQuestionPoints(nextAttempt);
      } else {
        setPhase('wrong');
        if (hintsShown === 0) {
          setHintsShown(1);
        }
      }
    }
  };

  const handleContinue = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      initQuestionState(nextIdx, outcomes);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setScore(0);
    setOutcomes({});
    setIsFinished(false);
    initQuestionState(0, {});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  // Dynamic Teacher Expression
  const teacherExpression: TeacherExpression = useMemo(() => {
    if (isFinished) return 'happy';
    if (phase === 'correct') return 'happy';
    if (phase === 'wrong') return 'encouraging';
    if (showHintInBubble && hintsShown > 0) {
      return hintsShown === 1 ? 'thinking' : 'explaining';
    }
    return currentQuestion.introExpression;
  }, [isFinished, phase, showHintInBubble, hintsShown, currentQuestion]);

  // Dynamic Teacher Speech Bubble Label & Text (ALL intros, hints, and feedback live ONLY on the left!)
  const teacherBubble = useMemo(() => {
    if (isFinished) {
      return {
        badge: 'Cô giáo chúc mừng',
        badgeStyle: 'bg-emerald-100 text-emerald-800',
        text: 'Chúc mừng con đã hoàn thành thử thách! Hôm nay con đã khám phá trọn vẹn hành trình của nước. Cô rất tự hào về con!',
        subText: '',
      };
    }

    if (phase === 'correct') {
      return {
        badge: 'Cô giáo khen ngợi',
        badgeStyle: 'bg-emerald-100 text-emerald-800',
        text: currentQuestion.correctFeedback,
        subText: currentQuestion.explanation,
      };
    }

    if (showHintInBubble && hintsShown > 0) {
      return {
        badge: `Gợi ý của cô (${hintsShown}/2)`,
        badgeStyle: 'bg-amber-100 text-amber-900',
        text: currentQuestion.hints[hintsShown - 1],
        subText: '',
      };
    }

    if (phase === 'wrong') {
      return {
        badge: 'Cô giáo động viên',
        badgeStyle: 'bg-rose-100 text-rose-800',
        text: currentQuestion.wrongFeedback,
        subText: hintsShown > 0 ? `Gợi ý của cô: ${currentQuestion.hints[hintsShown - 1]}` : '',
      };
    }

    return {
      badge: currentQuestion.groupTitle,
      badgeStyle: 'bg-sky-100 text-sky-800',
      text: currentQuestion.teacherIntro,
      subText: '',
    };
  }, [isFinished, phase, showHintInBubble, hintsShown, currentQuestion]);

  const completedCount = Object.values(outcomes).filter((o) => o.completed).length;
  const progressPct = isFinished
    ? 100
    : Math.max(
        8,
        Math.round(
          ((currentIndex + (phase === 'correct' ? 1 : 0)) / QUIZ_QUESTIONS.length) *
            100
        )
      );

  return (
    <div className="relative flex h-screen h-dvh w-full flex-col overflow-hidden select-none">
      {/* Sunlit Science Classroom Backdrop */}
      <ClassroomBackdrop />

      {/* Main Single-Screen Shell */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between px-3 py-2 sm:px-6 sm:py-3">
        {/* 1. TOP HEADER BAR: Logo + Progress + Single Score + Home */}
        <header className="flex shrink-0 items-center justify-between gap-2 sm:gap-4 h-12 sm:h-14">
          {/* Left: Game Brand */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 via-sky-500 to-blue-700 border-2 border-white shadow-md">
              <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden="true">
                <circle cx="20" cy="20" r="15" fill="#0ea5e9" />
                <path d="M10 15 Q17 10 22 16 Q25 22 17 27 Q11 24 10 15 Z" fill="#4ade80" />
                <path d="M24 14 Q31 15 30 23 Q26 26 23 21 Z" fill="#4ade80" />
                <path d="M7 23 Q15 29 27 25" fill="none" stroke="#bae6fd" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className="leading-none">
              <div className="font-display text-[11px] sm:text-xs font-black tracking-wide text-sky-900 drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]">
                WATER EXPLORERS
              </div>
              <div className="font-display text-xs sm:text-base font-black text-sky-950 drop-shadow-[0_1px_0_rgba(255,255,255,0.95)] whitespace-nowrap">
                Cùng cô giáo Khám phá Vòng tuần hoàn Nước
              </div>
            </div>
          </div>

          {/* Center: 10-Step Progress Bar */}
          <div
            className="hidden md:flex flex-1 max-w-md lg:max-w-lg items-center justify-center px-2"
            aria-label={`Tiến trình: câu ${currentIndex + 1} trên ${QUIZ_QUESTIONS.length}`}
          >
            <div className="relative flex w-full items-center justify-between rounded-full border-2 border-white/85 bg-sky-700/80 px-2.5 py-1.5 shadow-md backdrop-blur-xs">
              <div className="absolute left-5 right-5 top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-sky-950/45 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-300 via-yellow-400 to-orange-400 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              {QUIZ_QUESTIONS.map((q, idx) => {
                const isDone = Boolean(outcomes[q.id]?.completed);
                const isCurrent = !isFinished && idx === currentIndex;
                return (
                  <div
                    key={q.id}
                    title={`Câu ${q.id}`}
                    className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-black transition-all tabular-nums ${
                      isCurrent
                        ? 'bg-gradient-to-b from-amber-300 to-orange-500 text-white ring-2 ring-white scale-115 shadow-md'
                        : isDone
                        ? 'bg-gradient-to-b from-emerald-400 to-emerald-600 text-white border border-white'
                        : 'bg-sky-500 text-white/95 border border-sky-200'
                    }`}
                  >
                    {isCurrent || isDone ? (
                      <Star className="h-3.5 w-3.5 fill-white text-white" />
                    ) : (
                      q.id
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Single Score Display + Home Button */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="relative flex items-center gap-1.5 rounded-full border-2 border-white/90 bg-sky-800/90 px-3.5 py-1.5 text-white shadow-md">
              <Star className="h-4 w-4 sm:h-5 sm:w-5 fill-amber-300 text-amber-400 shrink-0" />
              <span className="font-display text-xs sm:text-sm font-black tabular-nums whitespace-nowrap">
                Điểm: {score}/100
              </span>

              {lastEarnedPoints !== null && phase === 'correct' && (
                <span
                  key={celebrateBurstKey}
                  className="animate-score-pop pointer-events-none absolute -bottom-7 right-2 rounded-full bg-emerald-500 px-2.5 py-0.5 font-display text-xs font-black text-white shadow-md whitespace-nowrap"
                >
                  +{lastEarnedPoints} điểm!
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsHomeOpen(true)}
              aria-label="Trang chủ và hướng dẫn"
              className="btn-glossy-blue flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 border-white text-white cursor-pointer shrink-0"
            >
              <Home className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </div>
        </header>

        {/* 2. MAIN TWO-ZONE STAGE */}
        <main className="grid flex-1 min-h-0 grid-cols-1 lg:grid-cols-12 gap-2 sm:gap-5 py-1 sm:py-2 items-stretch">
          {/* LEFT ZONE: ONLY FULL-BODY CÔ GIÁO + SPEECH BUBBLE */}
          <section
            className="lg:col-span-5 flex lg:flex-col justify-end min-h-0 relative"
            aria-label="Khu vực cô giáo hướng dẫn"
          >
            {/* Mobile/Tablet Compact Teacher + Speech Bubble (< lg) */}
            <div className="flex lg:hidden w-full items-center gap-2.5 rounded-2xl border-2 border-sky-200 bg-white/95 px-3 py-2 shadow-sm">
              <div className="h-20 w-14 shrink-0">
                <TeacherCharacter expression={teacherExpression} className="h-full w-full" />
              </div>
              <div className="flex-1 min-w-0">
                <span
                  className={`inline-block rounded-md px-2 py-0.5 text-[10px] font-black mb-0.5 ${teacherBubble.badgeStyle}`}
                >
                  {teacherBubble.badge}
                </span>
                <p className="text-xs font-bold text-slate-800 leading-snug">
                  {teacherBubble.text}
                </p>
                {teacherBubble.subText && (
                  <p className="mt-0.5 text-[11px] font-semibold text-sky-800 leading-tight">
                    {teacherBubble.subText}
                  </p>
                )}
              </div>
            </div>

            {/* Desktop Full-Body Teacher + Speech Bubble (>= lg) */}
            <div className="hidden lg:flex relative h-full w-full items-end gap-2">
              {/* Large Full-Body Teacher occupying ~86% of available character zone height */}
              <div className="relative z-10 h-[86%] max-h-[680px] w-[54%] max-w-[340px] shrink-0">
                <TeacherCharacter expression={teacherExpression} className="h-full w-full" />
              </div>

              {/* Teacher Speech Bubble positioned beside upper shoulder/head without covering face or hands */}
              <div className="relative z-20 mb-auto mt-[clamp(16px,4vh,48px)] flex-1 max-w-[330px]">
                {/* Excitement lines */}
                <div
                  className="pointer-events-none absolute -right-3 -top-3 flex flex-col gap-1 rotate-12"
                  aria-hidden="true"
                >
                  <span className="block h-1 w-4 rounded-full bg-amber-400" />
                  <span className="block h-1 w-5 rounded-full bg-amber-300 translate-x-1" />
                  <span className="block h-1 w-3.5 rounded-full bg-amber-400" />
                </div>

                <div className="speech-bubble-shell relative rounded-[26px] px-4 py-3.5">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span
                      className={`inline-block rounded-lg px-2.5 py-0.5 font-display text-xs font-black ${teacherBubble.badgeStyle}`}
                    >
                      {teacherBubble.badge}
                    </span>
                  </div>

                  <p className="text-[13.5px] xl:text-[15px] font-bold text-slate-800 leading-snug">
                    {teacherBubble.text}
                  </p>

                  {teacherBubble.subText && (
                    <p className="mt-2 border-t border-sky-100 pt-2 text-xs xl:text-[13px] font-semibold text-sky-900 leading-snug">
                      {teacherBubble.subText}
                    </p>
                  )}

                  {/* Speech bubble tail pointing left toward Teacher's face */}
                  <div
                    className="absolute -left-3 top-10 h-6 w-6 rotate-45 rounded-bl-md border-b-2 border-l-2 border-sky-200 bg-white"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* RIGHT ZONE: STRICTLY QUIZ QUESTION, ILLUSTRATION, OPTIONS & BUTTONS */}
          <section
            className="lg:col-span-7 flex flex-col min-h-0 justify-between"
            aria-label="Khu vực câu hỏi và trả lời"
          >
            {isFinished ? (
              <div className="flex-1 min-h-0">
                <SummaryScreen
                  totalScore={score}
                  outcomes={outcomes}
                  onRestart={handleRestart}
                />
              </div>
            ) : (
              <>
                {/* Main Question Card */}
                <div className="quiz-card-shell relative flex flex-1 min-h-0 flex-col justify-between rounded-[28px] px-4 pb-4 pt-6 sm:px-7 sm:pb-5 sm:pt-7 mt-2 sm:mt-3">
                  {/* Top-Center Glossy Capsule: Câu X/10 */}
                  <div className="btn-glossy-blue absolute -top-4 left-1/2 -translate-x-1/2 rounded-full border-2 border-white px-6 py-1 text-white shadow-md">
                    <span className="font-display text-sm sm:text-base font-black whitespace-nowrap tabular-nums">
                      Câu {currentIndex + 1}/{QUIZ_QUESTIONS.length}
                    </span>
                  </div>

                  {/* Top-Right Flask Decoration */}
                  <div
                    className="pointer-events-none absolute -right-2 -top-5 hidden sm:block h-14 w-14"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-md">
                      <path
                        d="M25 10 H39 V22 L51 47 C53 51, 50 56, 45 56 H19 C14 56, 11 51, 13 47 L25 22 Z"
                        fill="#e0f2fe"
                        stroke="#0284c7"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M17 41 H47 L50 48 C51 51, 49 54, 45 54 H19 C15 54, 13 51, 14 48 Z"
                        fill="#38bdf8"
                      />
                      <rect x="23" y="7" width="18" height="5" rx="2.5" fill="#7dd3fc" stroke="#0284c7" strokeWidth="2" />
                      <circle cx="52" cy="18" r="3" fill="#fbbf24" />
                      <circle cx="14" cy="16" r="2.5" fill="#fbbf24" />
                    </svg>
                  </div>

                  {/* Confetti Celebration Particles */}
                  {phase === 'correct' && celebrateBurstKey > 0 && (
                    <div
                      key={`burst-${celebrateBurstKey}`}
                      className="pointer-events-none absolute left-1/2 top-1/2 z-30"
                      aria-hidden="true"
                    >
                      {CONFETTI_PIECES.map((piece, idx) => (
                        <span
                          key={idx}
                          className="animate-confetti-piece absolute h-3 w-3 rounded-full"
                          style={
                            {
                              backgroundColor: piece.color,
                              '--tx': piece.tx,
                              '--ty': piece.ty,
                              '--rot': piece.rot,
                            } as React.CSSProperties
                          }
                        />
                      ))}
                    </div>
                  )}

                  {/* Question Text */}
                  <div className="mb-2 sm:mb-3">
                    <h1
                      className="font-display text-center font-black text-slate-900 leading-snug"
                      style={{
                        fontSize: 'clamp(1.05rem, 1.9vw, 1.42rem)',
                        textWrap: 'balance',
                      }}
                    >
                      {currentQuestion.question}
                    </h1>
                  </div>

                  {/* Illustration */}
                  <QuestionIllustration
                    questionId={currentQuestion.illustrationId}
                    className={
                      currentQuestion.type === 'matching' || currentQuestion.type === 'ordering'
                        ? 'h-[clamp(62px,11vh,94px)] w-full shrink-0 mb-2.5'
                        : 'h-[clamp(110px,21vh,190px)] w-full shrink-0 mb-3'
                    }
                  />

                  {/* Answer Choices / Interactive Area (Spacious & Clear) */}
                  <div className="flex flex-1 min-h-0 flex-col justify-center gap-2 sm:gap-2.5">
                    {(currentQuestion.type === 'mcq' || currentQuestion.type === 'true_false') &&
                      currentQuestion.options && (
                        <div
                          className={`grid gap-2 sm:gap-3 ${
                            currentQuestion.type === 'true_false'
                              ? 'grid-cols-1 sm:grid-cols-2'
                              : 'grid-cols-1'
                          }`}
                        >
                          {currentQuestion.options.map((opt) => {
                            const isSelected = selectedOptionId === opt.id;
                            const isCorrectChoice =
                              phase === 'correct' && opt.id === currentQuestion.correctOptionId;
                            const isWrongChoice =
                              phase === 'wrong' &&
                              isSelected &&
                              opt.id !== currentQuestion.correctOptionId;

                            return (
                              <button
                                key={opt.id}
                                type="button"
                                disabled={phase === 'correct'}
                                onClick={() => {
                                  setSelectedOptionId(opt.id);
                                  if (phase === 'wrong') setPhase('answering');
                                }}
                                className={`group flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-2.5 sm:px-5 sm:py-3.5 text-left transition-all cursor-pointer ${
                                  isCorrectChoice
                                    ? 'border-emerald-500 bg-emerald-50 shadow-sm'
                                    : isWrongChoice
                                    ? 'border-rose-400 bg-rose-50'
                                    : isSelected
                                    ? 'border-amber-400 bg-amber-100/95 shadow-[0_4px_14px_rgba(245,158,11,0.25)]'
                                    : 'border-sky-200 bg-white hover:border-sky-400 hover:bg-sky-50/75'
                                }`}
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <OptionIcon
                                    type={opt.icon}
                                    className="h-7 w-7 sm:h-8 sm:w-8 shrink-0"
                                  />
                                  <span className="font-display text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                                    {currentQuestion.type === 'mcq' ? `${opt.label}. ` : ''}
                                    {opt.text}
                                  </span>
                                </div>

                                {isCorrectChoice && (
                                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                                )}
                                {isWrongChoice && (
                                  <AlertCircle className="h-5 w-5 shrink-0 text-rose-500" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}

                    {currentQuestion.type === 'matching' &&
                      currentQuestion.matchingPairs &&
                      currentQuestion.shuffledRightOptions && (
                        <InteractiveMatching
                          pairs={currentQuestion.matchingPairs}
                          rightOptions={currentQuestion.shuffledRightOptions}
                          matches={matchingMap}
                          onChange={(next) => {
                            setMatchingMap(next);
                            if (phase === 'wrong') setPhase('answering');
                          }}
                          disabled={phase === 'correct'}
                          checkedCorrectIds={matchingLockedCorrect}
                          wrongIds={matchingWrongIds}
                        />
                      )}

                    {currentQuestion.type === 'ordering' && currentQuestion.orderingItems && (
                      <InteractiveOrdering
                        items={currentQuestion.orderingItems}
                        orderIds={orderIds}
                        onChange={(next) => {
                          setOrderIds(next);
                          if (phase === 'wrong') setPhase('answering');
                        }}
                        disabled={phase === 'correct'}
                        isSolved={phase === 'correct'}
                        scientificNote={currentQuestion.scientificNote}
                      />
                    )}
                  </div>
                </div>

                {/* 3. BOTTOM ACTION BAR: ONLY Gợi ý & Kiểm tra / Tiếp tục */}
                <div className="mt-2.5 flex shrink-0 items-center justify-between gap-3">
                  <button
                    type="button"
                    disabled={phase === 'correct'}
                    onClick={handleUseHint}
                    className="btn-glossy-blue flex items-center gap-2 rounded-full border-2 border-white px-5 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base font-black text-white disabled:opacity-50 cursor-pointer whitespace-nowrap"
                  >
                    <Lightbulb className="h-5 w-5 fill-amber-300 text-amber-200" />
                    <span>Gợi ý {hintsShown > 0 ? `(${hintsShown}/2)` : ''}</span>
                  </button>

                  {phase === 'correct' ? (
                    <button
                      type="button"
                      onClick={handleContinue}
                      className="btn-glossy-green flex items-center gap-2 rounded-full border-2 border-white px-6 py-2.5 sm:px-8 sm:py-3 text-sm sm:text-base font-black text-white cursor-pointer whitespace-nowrap"
                    >
                      <span>
                        {currentIndex === QUIZ_QUESTIONS.length - 1 ? 'Xem tổng kết' : 'Tiếp tục'}
                      </span>
                      <ChevronRight className="h-5 w-5 stroke-[3]" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!canCheck}
                      onClick={handleCheckAnswer}
                      className="btn-glossy-orange flex items-center gap-2 rounded-full border-2 border-white px-6 py-2.5 sm:px-8 sm:py-3 text-sm sm:text-base font-black text-white disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                    >
                      <span>Kiểm tra</span>
                      <ChevronRight className="h-5 w-5 stroke-[3]" />
                    </button>
                  )}
                </div>
              </>
            )}
          </section>
        </main>
      </div>

      {/* Home / Overview Modal */}
      <HomeModal
        isOpen={isHomeOpen}
        currentQuestionNum={currentIndex + 1}
        score={score}
        completedCount={completedCount}
        onClose={() => setIsHomeOpen(false)}
        onRestart={handleRestart}
      />
    </div>
  );
}
