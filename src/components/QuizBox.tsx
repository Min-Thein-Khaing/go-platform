import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, HelpCircle } from 'lucide-react';
import { QuizQuestion } from '../types/curriculum';

interface QuizBoxProps {
  lessonId: string;
  quiz: QuizQuestion;
  onPass: (lessonId: string) => void;
}

export const QuizBox: React.FC<QuizBoxProps> = ({ lessonId, quiz, onPass }) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  useEffect(() => {
    setSelectedIdx(null);
  }, [lessonId]);

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    if (idx === quiz.correctIndex) {
      onPass(lessonId);
    }
  };

  const isAnswered = selectedIdx !== null;
  const isCorrect = selectedIdx === quiz.correctIndex;

  return (
    <div className="mt-8 rounded-lg border border-[#21262D] bg-[#0D1117] p-5">
      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00ADD8] mb-2">
        <HelpCircle className="w-4 h-4" />
        <span>နားလည်မှု စစ်ဆေးရန် (Checkpoint Quiz)</span>
      </div>
      <p className="text-sm font-medium text-[#E6EDF3] mb-4">{quiz.questionMy}</p>

      <div className="space-y-2">
        {quiz.optionsMy.map((option, idx) => {
          const isThisSelected = selectedIdx === idx;
          const isThisCorrect = idx === quiz.correctIndex;

          let btnStyle =
            'border-[#21262D] bg-[#161B22]/50 text-[#C9D1D9] hover:border-[#30363D] hover:bg-[#161B22]';
          if (isAnswered) {
            if (isThisCorrect) {
              btnStyle =
                'border-emerald-500/60 bg-emerald-500/10 text-emerald-300';
            } else if (isThisSelected && !isThisCorrect) {
              btnStyle = 'border-rose-500/60 bg-rose-500/10 text-rose-300';
            } else {
              btnStyle = 'border-[#21262D] bg-[#0B0F14] text-[#6E7681]';
            }
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              className={`w-full text-left px-3.5 py-2.5 rounded-md border text-xs sm:text-sm transition-colors flex items-center justify-between gap-3 ${btnStyle}`}
            >
              <span>{option}</span>
              {isAnswered && isThisCorrect && (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              )}
              {isAnswered && isThisSelected && !isThisCorrect && (
                <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div
          className={`mt-4 p-3 rounded-md border text-xs leading-relaxed ${
            isCorrect
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
              : 'border-amber-500/30 bg-amber-500/10 text-amber-200'
          }`}
        >
          <span className="font-semibold block mb-1">
            {isCorrect
              ? 'မှန်ကန်ပါတယ်! ဤသင်ခန်းစာကို ပြီးဆုံးကြောင်း မှတ်သားပြီးပါပြီ။'
              : 'ထပ်မံစဉ်းစားကြည့်ပါ — ရှင်းလင်းချက်:'}
          </span>
          {quiz.explanationMy}
        </div>
      )}
    </div>
  );
};
