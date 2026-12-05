import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Check, Timer } from 'lucide-react';

// Set to true to bring back the countdown timer.
export const TIMER_ENABLED = false;
// Seconds allowed for every question (only used when TIMER_ENABLED is true).
export const QUESTION_SECONDS = 15;

// Long web addresses: allow a line break after / . - so they wrap at natural points
// instead of in the middle of a word, and never run past the edge of the button.
function renderOptionText(text) {
  if (!text.includes('://')) return text;
  return text.split(/([/.\-])/).map((part, i) =>
    /^[/.\-]$/.test(part) ? (
      <React.Fragment key={i}>
        {part}
        <wbr />
      </React.Fragment>
    ) : (
      part
    )
  );
}

export default function QuizCard({
  question,
  currentIndex,
  totalQuestions,
  currentScore,
  onConfirmAnswer,
  deadline,
  alreadyAnswered = false,
  t,
  lang,
  onOptionClickSound
}) {
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  // `deadline` (a timestamp) comes from App.jsx and is saved with the progress, so a page
  // refresh does not give the player a fresh 15 seconds.
  const deadlineRef = useRef(deadline ?? Date.now() + QUESTION_SECONDS * 1000);
  const [remainingMs, setRemainingMs] = useState(() => Math.max(0, deadlineRef.current - Date.now()));

  // Refs so the timer always sees the latest selection / callback without restarting.
  const selectedRef = useRef(null);
  // Already answered (restored while the explanation was open): do not run the timer again.
  const lockedRef = useRef(alreadyAnswered);
  const onConfirmRef = useRef(onConfirmAnswer);
  onConfirmRef.current = onConfirmAnswer;

  // 15-second countdown. App.jsx remounts this component for every question (key),
  // so each question starts a fresh timer. The timer stops once an answer is locked in.
  useEffect(() => {
    if (!TIMER_ENABLED) return undefined;
    const end = deadlineRef.current;
    const id = setInterval(() => {
      if (lockedRef.current) {
        clearInterval(id);
        return;
      }
      const remain = Math.max(0, end - Date.now());
      setRemainingMs(remain);
      if (remain <= 0) {
        lockedRef.current = true;
        clearInterval(id);
        // Time is up: submit whatever is selected, or no answer (counts as wrong).
        onConfirmRef.current(selectedRef.current, true);
      }
    }, 100);
    return () => clearInterval(id);
  }, []);

  const handleSelect = (id) => {
    if (lockedRef.current) return;
    selectedRef.current = id;
    setSelectedOptionId(id);
    if (onOptionClickSound) onOptionClickSound();
  };

  const handleConfirm = () => {
    if (!selectedOptionId || lockedRef.current) return;
    lockedRef.current = true;
    onConfirmAnswer(selectedOptionId, false);
  };

  const secondsLeft = Math.ceil(remainingMs / 1000);
  const timerPercent = (remainingMs / (QUESTION_SECONDS * 1000)) * 100;
  const isUrgent = secondsLeft <= 5;

  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 sm:py-8 w-full">
      {/* Progress */}
      <div className="mb-4">
        <div className="flex items-baseline justify-between text-lg font-bold text-slate-900 mb-2">
          <span>
            {t.questionOf} {currentIndex + 1} <span className="text-slate-500 font-semibold">/ {totalQuestions}</span>
          </span>
          <span>
            {t.scoreLabel} <span className="text-amber-700">{currentScore}</span>
          </span>
        </div>
        <div
          className="w-full bg-slate-200 h-3 rounded-full overflow-hidden"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
          aria-valuenow={currentIndex + 1}
        >
          <div
            className="bg-amber-500 h-full rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Countdown timer */}
      {TIMER_ENABLED && (
      <div className="mb-4" role="timer" aria-live="off">
        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-1.5 font-extrabold text-2xl tabular-nums min-w-[4.5rem] ${
              isUrgent ? 'text-red-600' : 'text-slate-900'
            }`}
          >
            <Timer className={`w-6 h-6 ${isUrgent ? 'animate-pulse' : ''}`} />
            <span>{secondsLeft}s</span>
          </div>
          <div className="flex-1 bg-slate-200 h-3 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${isUrgent ? 'bg-red-600' : 'bg-blue-800'}`}
              style={{ width: `${timerPercent}%`, transition: 'width 100ms linear' }}
            />
          </div>
        </div>
      </div>
      )}

      <div className="bg-white rounded-3xl p-5 sm:p-7 border-2 border-slate-200 shadow-md">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug mb-4">
          {question.question[lang] || question.question.ms}
        </h2>


        <div className="space-y-3 mt-5" role="radiogroup">
          {question.options.map((opt, idx) => {
            const isSelected = selectedOptionId === opt.id;
            const letter = String.fromCharCode(65 + idx);

            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelect(opt.id)}
                className={`w-full text-left p-4 min-h-[4rem] rounded-2xl border-2 transition-colors flex items-center gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-amber-50 border-amber-600 text-slate-950'
                    : 'bg-white hover:bg-slate-50 border-slate-300 text-slate-900'
                }`}
              >
                <span
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-lg shrink-0 ${
                    isSelected ? 'bg-amber-500 text-slate-950' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {isSelected ? <Check className="w-6 h-6" /> : letter}
                </span>
                <span
                  className={`min-w-0 flex-1 font-semibold leading-snug [overflow-wrap:anywhere] ${
                    (opt.text[lang] || opt.text.ms).includes('://') ? 'text-sm sm:text-base' : 'text-lg'
                  }`}
                >
                  {renderOptionText(opt.text[lang] || opt.text.ms)}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!selectedOptionId}
          onClick={handleConfirm}
          className={`mt-6 w-full min-h-[4rem] px-6 rounded-2xl font-extrabold text-xl flex items-center justify-center gap-3 transition-colors ${
            selectedOptionId
              ? 'bg-slate-900 hover:bg-slate-800 text-white shadow-md cursor-pointer'
              : 'bg-slate-200 text-slate-500 cursor-not-allowed'
          }`}
        >
          <span>{selectedOptionId ? t.confirmSelection : t.selectOptionPrompt}</span>
          {selectedOptionId && <ArrowRight className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
}
