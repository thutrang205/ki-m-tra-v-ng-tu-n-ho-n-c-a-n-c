import React from 'react';
import { KEY_TAKEAWAYS } from '../data/quizData';
import { Droplets, Play, RotateCcw, X } from 'lucide-react';

interface HomeModalProps {
  isOpen: boolean;
  currentQuestionNum: number;
  score: number;
  completedCount: number;
  onClose: () => void;
  onRestart: () => void;
}

export const HomeModal: React.FC<HomeModalProps> = ({
  isOpen,
  currentQuestionNum,
  score,
  completedCount,
  onClose,
  onRestart,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="home-modal-title"
    >
      <div className="quiz-card-shell relative w-full max-w-xl rounded-[28px] p-5 sm:p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng cửa sổ"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-sky-800 hover:bg-sky-200 transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-md">
            <Droplets className="h-6 w-6" />
          </div>
          <div>
            <div className="text-xs font-extrabold text-sky-600">WATER EXPLORERS · LỚP 4</div>
            <h2 id="home-modal-title" className="font-display text-lg sm:text-xl font-black text-slate-900">
              Cùng cô giáo Khám phá Vòng tuần hoàn Nước
            </h2>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
          Chào con đến với lớp học khoa học! Con hãy đồng hành cùng cô giáo vượt qua 10 câu hỏi thú vị để nhận huy hiệu <strong className="text-sky-800">Nhà Thám Hiểm Nước</strong> nhé.
        </p>

        <div className="grid grid-cols-2 gap-2 mb-4">
          {KEY_TAKEAWAYS.map((stage) => (
            <div key={stage.stage} className="rounded-xl border border-sky-200 bg-white px-3 py-2">
              <div className="font-display text-xs font-extrabold text-sky-900">{stage.stage}</div>
              <p className="text-[11px] text-slate-600 leading-snug mt-0.5">{stage.desc}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-xl bg-sky-50 border border-sky-200 px-3.5 py-2 mb-4 text-xs font-bold text-sky-900">
          <span>Tiến trình hiện tại: Câu {currentQuestionNum}/10</span>
          <span className="tabular-nums">Hoàn thành: {completedCount}/10 · Điểm: {score}/100</span>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => {
              onRestart();
              onClose();
            }}
            className="flex items-center gap-1.5 rounded-full border-2 border-sky-300 bg-white px-4 py-2 text-xs sm:text-sm font-extrabold text-sky-800 hover:bg-sky-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Bắt đầu lại từ đầu
          </button>

          <button
            type="button"
            onClick={onClose}
            className="btn-glossy-orange flex items-center gap-1.5 rounded-full px-5 py-2 text-xs sm:text-sm font-extrabold text-white cursor-pointer"
          >
            <Play className="h-4 w-4 fill-white" />
            Tiếp tục khám phá
          </button>
        </div>
      </div>
    </div>
  );
};
