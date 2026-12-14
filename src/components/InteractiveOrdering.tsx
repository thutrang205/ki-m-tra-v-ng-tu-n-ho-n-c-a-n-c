import React, { useState } from 'react';
import { OrderingItem } from '../data/quizData';
import { ArrowDown, ArrowUp, Check, GripVertical, Info } from 'lucide-react';

interface InteractiveOrderingProps {
  items: OrderingItem[];
  orderIds: string[];
  onChange: (nextOrderIds: string[]) => void;
  disabled: boolean;
  isSolved: boolean;
  scientificNote?: string;
}

export const InteractiveOrdering: React.FC<InteractiveOrderingProps> = ({
  items,
  orderIds,
  onChange,
  disabled,
  isSolved,
  scientificNote,
}) => {
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const itemById = (id: string) => items.find((i) => i.id === id)!;

  const moveItem = (fromIdx: number, toIdx: number) => {
    if (disabled || toIdx < 0 || toIdx >= orderIds.length || fromIdx === toIdx) return;
    const next = [...orderIds];
    const [removed] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, removed);
    onChange(next);
    setSelectedIdx(null);
  };

  const handleCardTap = (idx: number) => {
    if (disabled) return;
    if (selectedIdx === null) {
      setSelectedIdx(idx);
    } else if (selectedIdx === idx) {
      setSelectedIdx(null);
    } else {
      const next = [...orderIds];
      const temp = next[selectedIdx];
      next[selectedIdx] = next[idx];
      next[idx] = temp;
      onChange(next);
      setSelectedIdx(null);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
        <span>Kéo thả, nhấn 2 thẻ để đổi chỗ, hoặc dùng mũi tên lên/xuống</span>
      </div>

      <div className="flex flex-col gap-1.5">
        {orderIds.map((id, idx) => {
          const item = itemById(id);
          const isPositionCorrect = isSolved && item.correctOrder === idx + 1;
          const isSelected = selectedIdx === idx;

          return (
            <div
              key={id}
              draggable={!disabled}
              onDragStart={() => setDragIdx(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIdx !== null) {
                  moveItem(dragIdx, idx);
                  setDragIdx(null);
                }
              }}
              onDragEnd={() => setDragIdx(null)}
              onClick={() => handleCardTap(idx)}
              className={`flex items-center justify-between gap-2 rounded-xl border-2 px-3 py-2 transition-all ${
                disabled ? 'cursor-default' : 'cursor-pointer'
              } ${
                isPositionCorrect
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                  : isSelected
                  ? 'border-amber-500 bg-amber-100 ring-2 ring-amber-300'
                  : 'border-sky-200 bg-white hover:border-sky-400 hover:bg-sky-50/70'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {!disabled && <GripVertical className="h-4 w-4 shrink-0 text-slate-400" />}
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${
                    isPositionCorrect
                      ? 'bg-emerald-500 text-white'
                      : 'bg-sky-600 text-white'
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-800 truncate">
                  {item.text}
                </span>
              </div>

              <div className="flex items-center gap-1 shrink-0" onClick={(e) => e.stopPropagation()}>
                {isPositionCorrect ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  !disabled && (
                    <>
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveItem(idx, idx - 1)}
                        aria-label={`Đưa ${item.text} lên`}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100 disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === orderIds.length - 1}
                        onClick={() => moveItem(idx, idx + 1)}
                        aria-label={`Đưa ${item.text} xuống`}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100 disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </>
                  )
                )}
              </div>
            </div>
          );
        })}
      </div>

      {scientificNote && (
        <div className="flex items-start gap-1.5 rounded-xl bg-sky-50/90 px-2.5 py-1.5 text-[11px] leading-snug text-sky-900 border border-sky-200">
          <Info className="h-3.5 w-3.5 shrink-0 text-sky-600 mt-0.5" />
          <span>{scientificNote}</span>
        </div>
      )}
    </div>
  );
};
