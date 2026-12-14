import React, { useState } from 'react';
import { MatchingPair } from '../data/quizData';
import { Check, Link2, RotateCcw, X } from 'lucide-react';

interface InteractiveMatchingProps {
  pairs: MatchingPair[];
  rightOptions: { id: string; text: string }[];
  matches: Record<string, string>; // leftId -> rightId
  onChange: (nextMatches: Record<string, string>) => void;
  disabled: boolean;
  checkedCorrectIds: string[]; // leftIds verified correct
  wrongIds: string[]; // leftIds highlighted wrong
}

const PAIR_COLORS = [
  { bg: 'bg-amber-100', border: 'border-amber-400', badge: 'bg-amber-500 text-white' },
  { bg: 'bg-sky-100', border: 'border-sky-400', badge: 'bg-sky-500 text-white' },
  { bg: 'bg-indigo-100', border: 'border-indigo-400', badge: 'bg-indigo-500 text-white' },
  { bg: 'bg-teal-100', border: 'border-teal-400', badge: 'bg-teal-500 text-white' },
];

export const InteractiveMatching: React.FC<InteractiveMatchingProps> = ({
  pairs,
  rightOptions,
  matches,
  onChange,
  disabled,
  checkedCorrectIds,
  wrongIds,
}) => {
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);

  const handleLeftClick = (leftId: string) => {
    if (disabled || checkedCorrectIds.includes(leftId)) return;
    if (selectedLeftId === leftId) {
      setSelectedLeftId(null);
      return;
    }
    setSelectedLeftId(leftId);
  };

  const handleRightClick = (rightId: string) => {
    if (disabled) return;

    // Check if this rightId is already locked as correct
    const lockedOwner = Object.entries(matches).find(
      ([lId, rId]) => rId === rightId && checkedCorrectIds.includes(lId)
    );
    if (lockedOwner) return;

    if (selectedLeftId) {
      const next = { ...matches };
      // Remove rightId from any other unverified left item
      Object.keys(next).forEach((k) => {
        if (next[k] === rightId && !checkedCorrectIds.includes(k)) {
          delete next[k];
        }
      });
      next[selectedLeftId] = rightId;
      onChange(next);
      setSelectedLeftId(null);
    } else {
      // If clicking a matched right option without a selected left, unmatch it
      const owner = Object.entries(matches).find(([, rId]) => rId === rightId);
      if (owner && !checkedCorrectIds.includes(owner[0])) {
        const next = { ...matches };
        delete next[owner[0]];
        onChange(next);
      }
    }
  };

  const handleClearUnverified = () => {
    if (disabled) return;
    const next: Record<string, string> = {};
    checkedCorrectIds.forEach((id) => {
      if (matches[id]) next[id] = matches[id];
    });
    onChange(next);
    setSelectedLeftId(null);
  };

  const getPairIndexForLeft = (leftId: string) => pairs.findIndex((p) => p.id === leftId);

  const getOwnerLeftForRight = (rightId: string) => {
    const entry = Object.entries(matches).find(([, rId]) => rId === rightId);
    return entry ? entry[0] : null;
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
        <span className="flex items-center gap-1.5">
          <Link2 className="h-3.5 w-3.5 text-sky-600" />
          Chọn 1 hiện tượng bên trái rồi chọn mô tả phù hợp bên phải
        </span>
        {!disabled && Object.keys(matches).length > checkedCorrectIds.length && (
          <button
            type="button"
            onClick={handleClearUnverified}
            className="flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs font-bold text-sky-700 hover:bg-sky-100 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Nối lại
          </button>
        )}
      </div>

      <div className="grid grid-cols-12 gap-2.5 sm:gap-3 items-stretch">
        {/* Left Column: Phenomena */}
        <div className="col-span-5 flex flex-col gap-2 justify-between">
          {pairs.map((pair, idx) => {
            const isSelected = selectedLeftId === pair.id;
            const isMatched = Boolean(matches[pair.id]);
            const isCorrect = checkedCorrectIds.includes(pair.id);
            const isWrong = wrongIds.includes(pair.id);
            const color = PAIR_COLORS[idx % PAIR_COLORS.length];

            return (
              <button
                key={pair.id}
                type="button"
                disabled={disabled || isCorrect}
                onClick={() => handleLeftClick(pair.id)}
                className={`flex items-center justify-between gap-2 rounded-xl border-2 px-2.5 py-2 text-left text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isCorrect
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                    : isWrong
                    ? 'border-rose-400 bg-rose-50 text-rose-900'
                    : isSelected
                    ? 'border-amber-500 bg-amber-100 text-slate-900 ring-2 ring-amber-300 scale-[1.01]'
                    : isMatched
                    ? `${color.border} ${color.bg} text-slate-900`
                    : 'border-sky-200 bg-white text-slate-800 hover:border-sky-400 hover:bg-sky-50'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${
                      isCorrect
                        ? 'bg-emerald-500 text-white'
                        : isWrong
                        ? 'bg-rose-500 text-white'
                        : color.badge
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="truncate">{pair.leftText}</span>
                </div>
                {isCorrect && <Check className="h-4 w-4 shrink-0 text-emerald-600" />}
                {isWrong && <X className="h-4 w-4 shrink-0 text-rose-500" />}
              </button>
            );
          })}
        </div>

        {/* Center Connector Visual */}
        <div className="col-span-1 flex flex-col items-center justify-around py-2 text-sky-400" aria-hidden="true">
          {pairs.map((p) => {
            const matched = Boolean(matches[p.id]);
            const isCorrect = checkedCorrectIds.includes(p.id);
            return (
              <div
                key={p.id}
                className={`h-0.5 w-full rounded-full transition-colors ${
                  isCorrect ? 'bg-emerald-500' : matched ? 'bg-sky-500' : 'bg-sky-200'
                }`}
              />
            );
          })}
        </div>

        {/* Right Column: Descriptions */}
        <div className="col-span-6 flex flex-col gap-2 justify-between">
          {rightOptions.map((opt) => {
            const ownerLeftId = getOwnerLeftForRight(opt.id);
            const ownerIdx = ownerLeftId ? getPairIndexForLeft(ownerLeftId) : -1;
            const color = ownerIdx >= 0 ? PAIR_COLORS[ownerIdx % PAIR_COLORS.length] : null;
            const isCorrect = ownerLeftId ? checkedCorrectIds.includes(ownerLeftId) : false;
            const isWrong = ownerLeftId ? wrongIds.includes(ownerLeftId) : false;

            return (
              <button
                key={opt.id}
                type="button"
                disabled={disabled || isCorrect}
                onClick={() => handleRightClick(opt.id)}
                className={`flex items-center justify-between gap-2 rounded-xl border-2 px-2.5 py-2 text-left text-xs sm:text-[13px] font-semibold leading-tight transition-all cursor-pointer ${
                  isCorrect
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                    : isWrong
                    ? 'border-rose-400 bg-rose-50 text-rose-900'
                    : color
                    ? `${color.border} ${color.bg} text-slate-900`
                    : selectedLeftId
                    ? 'border-sky-300 bg-sky-50/70 text-slate-800 hover:border-amber-400 hover:bg-amber-50'
                    : 'border-sky-200 bg-white text-slate-700 hover:border-sky-300'
                }`}
              >
                <span className="line-clamp-2">{opt.text}</span>
                {ownerIdx >= 0 && color && (
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold ${
                      isCorrect
                        ? 'bg-emerald-500 text-white'
                        : isWrong
                        ? 'bg-rose-500 text-white'
                        : color.badge
                    }`}
                  >
                    {ownerIdx + 1}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
