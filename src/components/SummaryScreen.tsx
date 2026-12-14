import React, { useState } from 'react';
import { KEY_TAKEAWAYS, QUIZ_QUESTIONS, QuizQuestion } from '../data/quizData';
import { Award, CheckCircle2, ChevronLeft, ChevronRight, Eye, RotateCcw, Star } from 'lucide-react';

export interface QuestionOutcome {
  completed: boolean;
  attempts: number;
  pointsEarned: number;
  hintsUsed: number;
}

interface SummaryScreenProps {
  totalScore: number;
  outcomes: Record<number, QuestionOutcome>;
  onRestart: () => void;
}

function getCorrectAnswerDisplay(q: QuizQuestion): string {
  if ((q.type === 'mcq' || q.type === 'true_false') && q.options && q.correctOptionId) {
    const opt = q.options.find((o) => o.id === q.correctOptionId);
    return opt ? `${opt.label}. ${opt.text}` : '';
  }
  if (q.type === 'matching' && q.matchingPairs) {
    return q.matchingPairs.map((p) => `${p.leftText} → ${p.rightText}`).join(' · ');
  }
  if (q.type === 'ordering' && q.orderingItems) {
    return [...q.orderingItems]
      .sort((a, b) => a.correctOrder - b.correctOrder)
      .map((item, i) => `${i + 1}. ${item.text}`)
      .join(' → ');
  }
  return '';
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  totalScore,
  outcomes,
  onRestart,
}) => {
  const [reviewMode, setReviewMode] = useState(false);
  const [reviewIdx, setReviewIdx] = useState(0);

  const completedCount = QUIZ_QUESTIONS.filter((q) => outcomes[q.id]?.completed).length;
  const firstTryCount = QUIZ_QUESTIONS.filter(
    (q) => outcomes[q.id]?.completed && outcomes[q.id]?.attempts === 1
  ).length;

  if (reviewMode) {
    const q = QUIZ_QUESTIONS[reviewIdx];
    const outcome = outcomes[q.id];
    const answerText = getCorrectAnswerDisplay(q);

    return (
      <div className="quiz-card-shell relative flex h-full w-full flex-col justify-between rounded-[26px] p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-sky-100 pb-2.5">
          <button
            type="button"
            onClick={() => setReviewMode(false)}
            className="flex items-center gap-1 rounded-xl bg-sky-100 px-3 py-1.5 text-xs font-extrabold text-sky-800 hover:bg-sky-200 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            Quay lại tổng kết
          </button>
          <span className="font-display text-sm font-extrabold text-sky-900">
            Xem lại câu {reviewIdx + 1}/{QUIZ_QUESTIONS.length}
          </span>
          <span className="tabular-nums rounded-xl bg-amber-100 px-2.5 py-1 text-xs font-extrabold text-amber-800">
            +{outcome?.pointsEarned ?? 0}/{q.points} điểm
          </span>
        </div>

        <div className="flex items-center justify-center gap-1.5 py-2">
          {QUIZ_QUESTIONS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setReviewIdx(idx)}
              className={`h-7 w-7 rounded-full text-xs font-extrabold transition-all cursor-pointer tabular-nums ${
                idx === reviewIdx
                  ? 'bg-sky-600 text-white shadow-md scale-110'
                  : outcomes[item.id]?.attempts === 1
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-sky-100 text-sky-800 hover:bg-sky-200'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        <div className="flex flex-1 min-h-0 flex-col justify-center gap-2.5 overflow-hidden">
          <div className="text-xs font-bold text-sky-600">{q.groupTitle}</div>
          <h3 className="font-display text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
            Câu {q.id}: {q.question}
          </h3>

          <div className="rounded-2xl border border-emerald-300 bg-emerald-50/90 p-3">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 mb-1">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              Đáp án chính xác:
            </div>
            <p className="text-xs sm:text-sm font-bold text-emerald-950 leading-relaxed">
              {answerText}
            </p>
          </div>

          <div className="rounded-2xl border border-sky-200 bg-sky-50/90 p-3">
            <div className="text-xs font-extrabold text-sky-800 mb-1">
              Giải thích của cô giáo:
            </div>
            <p className="text-xs sm:text-sm font-medium text-slate-700 leading-relaxed">
              {q.explanation}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-2 border-t border-sky-100">
          <button
            type="button"
            disabled={reviewIdx === 0}
            onClick={() => setReviewIdx((i) => Math.max(0, i - 1))}
            className="flex items-center gap-1 rounded-xl border border-sky-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-sky-800 hover:bg-sky-50 disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            Câu trước
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="btn-glossy-orange flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-extrabold text-white cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Chơi lại
          </button>

          <button
            type="button"
            disabled={reviewIdx === QUIZ_QUESTIONS.length - 1}
            onClick={() => setReviewIdx((i) => Math.min(QUIZ_QUESTIONS.length - 1, i + 1))}
            className="flex items-center gap-1 rounded-xl border border-sky-200 bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-sky-800 hover:bg-sky-50 disabled:opacity-40 cursor-pointer"
          >
            Câu tiếp
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-card-shell relative flex h-full w-full flex-col justify-between rounded-[26px] p-4 sm:p-6">
      {/* Top Celebration Badge */}
      <div className="flex flex-col items-center text-center gap-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 px-5 py-1.5 shadow-md border-2 border-white">
          <Award className="h-5 w-5 text-amber-950" />
          <span className="font-display text-xs sm:text-sm font-black tracking-wide text-amber-950">
            HUY HIỆU: NHÀ THÁM HIỂM NƯỚC
          </span>
        </div>

        <h2 className="font-display text-lg sm:text-2xl font-black text-slate-900 leading-tight">
          Hoàn thành hành trình khám phá!
        </h2>
      </div>

      {/* Score & Accuracy Strip */}
      <div className="grid grid-cols-3 gap-3 my-1">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-amber-200 bg-amber-50/90 py-2.5 px-2">
          <span className="text-[11px] font-bold text-amber-800">Tổng điểm</span>
          <div className="flex items-center gap-1 mt-0.5">
            <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
            <span className="font-display text-lg sm:text-2xl font-black text-amber-950 tabular-nums">
              {totalScore}/100
            </span>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50/90 py-2.5 px-2">
          <span className="text-[11px] font-bold text-emerald-800">Số câu đúng</span>
          <span className="font-display text-lg sm:text-2xl font-black text-emerald-950 tabular-nums mt-0.5">
            {completedCount}/10
          </span>
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border border-sky-200 bg-sky-50/90 py-2.5 px-2">
          <span className="text-[11px] font-bold text-sky-800">Đúng lần đầu</span>
          <span className="font-display text-lg sm:text-2xl font-black text-sky-950 tabular-nums mt-0.5">
            {firstTryCount}/10
          </span>
        </div>
      </div>

      {/* Teacher's Final Praise */}
      <div className="rounded-2xl border border-sky-200 bg-white p-3.5 shadow-sm">
        <div className="text-xs font-extrabold text-sky-700 mb-1">Nhận xét của cô giáo:</div>
        <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
          &ldquo;Chúc mừng con đã hoàn thành thử thách! Hôm nay con đã khám phá được hành trình của nước từ mặt đất lên bầu trời, hình thành mây, tạo mưa và trở về với sông hồ, biển cả. Cô rất vui vì con đã cố gắng hoàn thành tất cả các câu hỏi!&rdquo;
        </p>
      </div>

      {/* 4 Key Scientific Takeaways */}
      <div className="grid grid-cols-2 gap-2.5 my-1">
        {KEY_TAKEAWAYS.map((item) => (
          <div
            key={item.stage}
            className="rounded-xl border border-sky-100 bg-white/95 px-3 py-2 shadow-xs"
          >
            <div className="font-display text-xs sm:text-sm font-extrabold text-sky-900">
              {item.stage}
            </div>
            <p className="text-[11px] sm:text-xs text-slate-600 leading-snug mt-0.5">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-center gap-3 pt-1">
        <button
          type="button"
          onClick={() => setReviewMode(true)}
          className="btn-glossy-blue flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white cursor-pointer whitespace-nowrap"
        >
          <Eye className="h-4 w-4" />
          Xem lại câu hỏi
        </button>

        <button
          type="button"
          onClick={onRestart}
          className="btn-glossy-orange flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="h-4 w-4" />
          Chơi lại
        </button>
      </div>
    </div>
  );
};
