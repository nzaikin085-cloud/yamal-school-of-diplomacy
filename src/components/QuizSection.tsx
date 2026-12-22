import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarPlus,
  Check,
  RotateCcw,
} from 'lucide-react';
import {
  OFFICIAL_URLS,
  QUIZ_COPY,
  STATIC_ICS_PATH,
  type AgeAnswer,
  type ExpAnswer,
  type GoalAnswer,
} from '../data/siteContent';

interface QuizSectionProps {
  isExpired: boolean;
}

type QuizMode = 'overview' | 'active' | 'result';

export function QuizSection({ isExpired }: QuizSectionProps) {
  const [mode, setMode] = useState<QuizMode>('overview');
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [age, setAge] = useState<AgeAnswer | null>(null);
  const [goal, setGoal] = useState<GoalAnswer | null>(null);
  const [exp, setExp] = useState<ExpAnswer | null>(null);
  const [guardMessage, setGuardMessage] = useState('');

  const legendRef = useRef<HTMLLegendElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const stepChangedRef = useRef(false);

  useEffect(() => {
    if (!stepChangedRef.current) return;
    stepChangedRef.current = false;

    if (mode === 'active') {
      legendRef.current?.focus();
    } else if (mode === 'result') {
      resultHeadingRef.current?.focus();
    }
  }, [mode, step]);

  const startQuiz = () => {
    stepChangedRef.current = true;
    setMode('active');
    setStep(1);
    setGuardMessage('');
  };

  const resetQuiz = () => {
    stepChangedRef.current = true;
    setAge(null);
    setGoal(null);
    setExp(null);
    setGuardMessage('');
    setStep(1);
    setMode('active');
  };

  const currentSelected = step === 1 ? age : step === 2 ? goal : exp;

  const handleNext = () => {
    // Graft #3: focusable aria-disabled guard with inline role="status" prompt
    if (!currentSelected) {
      setGuardMessage(QUIZ_COPY.guardPrompt);
      return;
    }

    setGuardMessage('');
    stepChangedRef.current = true;

    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else {
      setMode('result');
    }
  };

  const handleBack = () => {
    setGuardMessage('');
    stepChangedRef.current = true;
    if (step === 2) setStep(1);
    else if (step === 3) setStep(2);
  };

  const checklistItems =
    age && goal && exp
      ? [
          QUIZ_COPY.baseChecklistItem,
          QUIZ_COPY.goalChecklist[goal],
          QUIZ_COPY.expChecklist[exp],
        ]
      : [];

  return (
    <section
      id="quiz"
      aria-labelledby="quiz-title"
      className="border-y border-rule bg-surface py-12 md:py-20 xl:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 lg:px-8">
        <div className="mx-auto max-w-[840px]">
          <p className="tabular-figures font-mono text-[12px] font-medium tracking-[0.02em] text-ink-muted sm:text-[13px]">
            {QUIZ_COPY.index} / {QUIZ_COPY.eyebrow}
          </p>
          <h2
            id="quiz-title"
            className="font-display-serif mt-2 text-[28px] font-semibold leading-[1.16] tracking-[-0.015em] text-ink md:text-[32px] xl:text-[36px]"
          >
            {isExpired ? QUIZ_COPY.titleExpired : QUIZ_COPY.title}
          </h2>
          <p className="mt-4 max-w-[62ch] text-[16px] leading-[1.6] text-ink-secondary">
            {isExpired ? QUIZ_COPY.subtitleExpired : QUIZ_COPY.subtitle}
          </p>

          <div className="mt-8 rounded-[12px] border border-rule bg-card p-5 md:p-8">
            {mode === 'overview' && (
              /* Non-dead static 3-track readiness checklist rendered cleanly in SSR / no-JS */
              <div>
                <h3 className="text-[18px] font-semibold leading-[1.3] text-ink md:text-[20px]">
                  {QUIZ_COPY.staticChecklistTitle}
                </h3>

                <ul className="mt-5 divide-y divide-rule border-y border-rule">
                  {QUIZ_COPY.staticChecklistTracks.map((track) => (
                    <li key={track.heading} className="py-4">
                      <p className="text-[15px] font-semibold leading-[1.35] text-ink">
                        {track.heading}
                      </p>
                      <p className="mt-1.5 text-[15px] leading-[1.55] text-ink-secondary">
                        {track.text}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={startQuiz}
                    className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-3 text-[15px] font-medium text-inverse hover:bg-accent-hover active:bg-accent-active sm:w-auto"
                  >
                    <span>{QUIZ_COPY.startButton}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {mode === 'active' && (
              <div>
                <div className="mb-5 flex items-center justify-between gap-4 border-b border-rule pb-4">
                  <span className="tabular-figures font-mono text-[13px] font-medium tracking-[0.02em] text-accent">
                    {QUIZ_COPY.stepLabel(step)}
                  </span>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {[1, 2, 3].map((dot) => (
                      <span
                        key={dot}
                        className={`h-1.5 w-8 rounded-[2px] ${
                          dot <= step ? 'bg-accent' : 'bg-sunken'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {step === 1 && (
                  <fieldset className="m-0 border-0 p-0">
                    <legend
                      ref={legendRef}
                      tabIndex={-1}
                      className="text-[18px] font-semibold leading-[1.35] text-ink outline-none md:text-[20px]"
                    >
                      {QUIZ_COPY.questions.age.legend}
                    </legend>
                    <div className="mt-5 grid grid-cols-1 gap-3">
                      {QUIZ_COPY.questions.age.options.map((opt) => {
                        const selected = age === opt.value;
                        return (
                          <label
                            key={opt.value}
                            className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-[4px] border px-4 py-3 text-[15px] font-medium leading-[1.4] transition-colors duration-150 ${
                              selected
                                ? 'border-2 border-accent bg-accent-soft text-ink'
                                : 'border-border-control bg-surface text-ink hover:bg-raised'
                            }`}
                          >
                            <input
                              type="radio"
                              name="quiz-age"
                              value={opt.value}
                              checked={selected}
                              onChange={() => {
                                setAge(opt.value);
                                setGuardMessage('');
                              }}
                              className="sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                selected
                                  ? 'border-accent bg-accent text-inverse'
                                  : 'border-border-control bg-card'
                              }`}
                            >
                              {selected && <Check className="h-3.5 w-3.5" strokeWidth={2} />}
                            </span>
                            <span>{opt.label}</span>
                          </label>
                        );
                      })}
                    </div>

                    {/* Graft #3: early exit shortcut on age_other */}
                    {age === 'age_other' && (
                      <div className="mt-4 rounded-[4px] border border-warning bg-warning-bg p-4 text-[14px] leading-[1.5] text-warning">
                        <p>{QUIZ_COPY.ageOtherShortcutText}</p>
                        <a
                          href="#channels"
                          className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 font-medium underline underline-offset-4 sm:min-h-0"
                        >
                          <span>{QUIZ_COPY.ageOtherShortcutLabel}</span>
                          <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </fieldset>
                )}

                {step === 2 && (
                  <fieldset className="m-0 border-0 p-0">
                    <legend
                      ref={legendRef}
                      tabIndex={-1}
                      className="text-[18px] font-semibold leading-[1.35] text-ink outline-none md:text-[20px]"
                    >
                      {QUIZ_COPY.questions.goal.legend}
                    </legend>
                    <div className="mt-5 grid grid-cols-1 gap-3">
                      {QUIZ_COPY.questions.goal.options.map((opt) => {
                        const selected = goal === opt.value;
                        return (
                          <label
                            key={opt.value}
                            className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-[4px] border px-4 py-3 text-[15px] font-medium leading-[1.4] transition-colors duration-150 ${
                              selected
                                ? 'border-2 border-accent bg-accent-soft text-ink'
                                : 'border-border-control bg-surface text-ink hover:bg-raised'
                            }`}
                          >
                            <input
                              type="radio"
                              name="quiz-goal"
                              value={opt.value}
                              checked={selected}
                              onChange={() => {
                                setGoal(opt.value);
                                setGuardMessage('');
                              }}
                              className="sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                selected
                                  ? 'border-accent bg-accent text-inverse'
                                  : 'border-border-control bg-card'
                              }`}
                            >
                              {selected && <Check className="h-3.5 w-3.5" strokeWidth={2} />}
                            </span>
                            <span>{opt.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                {step === 3 && (
                  <fieldset className="m-0 border-0 p-0">
                    <legend
                      ref={legendRef}
                      tabIndex={-1}
                      className="text-[18px] font-semibold leading-[1.35] text-ink outline-none md:text-[20px]"
                    >
                      {QUIZ_COPY.questions.exp.legend}
                    </legend>
                    <div className="mt-5 grid grid-cols-1 gap-3">
                      {QUIZ_COPY.questions.exp.options.map((opt) => {
                        const selected = exp === opt.value;
                        return (
                          <label
                            key={opt.value}
                            className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-[4px] border px-4 py-3 text-[15px] font-medium leading-[1.4] transition-colors duration-150 ${
                              selected
                                ? 'border-2 border-accent bg-accent-soft text-ink'
                                : 'border-border-control bg-surface text-ink hover:bg-raised'
                            }`}
                          >
                            <input
                              type="radio"
                              name="quiz-exp"
                              value={opt.value}
                              checked={selected}
                              onChange={() => {
                                setExp(opt.value);
                                setGuardMessage('');
                              }}
                              className="sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                selected
                                  ? 'border-accent bg-accent text-inverse'
                                  : 'border-border-control bg-card'
                              }`}
                            >
                              {selected && <Check className="h-3.5 w-3.5" strokeWidth={2} />}
                            </span>
                            <span>{opt.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                {guardMessage && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="mt-4 rounded-[4px] border border-error bg-error-bg px-3 py-2 text-[14px] leading-[1.45] text-error"
                  >
                    {guardMessage}
                  </p>
                )}

                <div className="mt-6 flex flex-col-reverse gap-3 border-t border-rule pt-5 sm:flex-row sm:items-center sm:justify-between">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] border border-border-control bg-card px-5 py-3 text-[15px] font-medium text-ink hover:bg-raised sm:w-auto"
                    >
                      <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      <span>{QUIZ_COPY.backLabel}</span>
                    </button>
                  ) : (
                    <span className="hidden sm:inline" />
                  )}

                  <button
                    type="button"
                    aria-disabled={!currentSelected}
                    onClick={handleNext}
                    className={`press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] px-5 py-3 text-[15px] font-medium sm:w-auto ${
                      currentSelected
                        ? 'bg-accent text-inverse hover:bg-accent-hover active:bg-accent-active'
                        : 'border border-border-control bg-raised text-ink-secondary hover:bg-sunken'
                    }`}
                  >
                    <span>{step === 3 ? QUIZ_COPY.submitLabel : QUIZ_COPY.nextLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {mode === 'result' && age && goal && exp && (
              <div aria-live="polite">
                <div
                  className={`rounded-[4px] border px-4 py-3 text-[14px] font-medium ${
                    age === 'age_other'
                      ? 'border-warning bg-warning-bg text-warning'
                      : 'border-success bg-success-bg text-success'
                  }`}
                >
                  Персональный план сформирован локально в браузере
                </div>

                <h3
                  ref={resultHeadingRef}
                  tabIndex={-1}
                  className="font-display-serif mt-5 text-[24px] font-semibold leading-[1.2] text-ink outline-none md:text-[28px]"
                >
                  {QUIZ_COPY.resultHeadings[age]}
                </h3>
                <p className="mt-2 max-w-[60ch] text-[15px] leading-[1.58] text-ink-secondary md:text-[16px]">
                  {QUIZ_COPY.resultSubtitles[age]}
                </p>

                <ul className="mt-6 space-y-3 border-y border-rule py-5">
                  {checklistItems.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.55] text-ink">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-success"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={OFFICIAL_URLS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-5 py-3 text-[15px] font-medium text-inverse hover:bg-accent-hover sm:w-auto"
                  >
                    <span>{QUIZ_COPY.resultCtaTelegram}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only"> (откроется в новой вкладке)</span>
                  </a>

                  {!isExpired && (
                    <a
                      href={STATIC_ICS_PATH}
                      download="yamal-diplomacy-2027-start.ics"
                      className="press-btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[4px] border border-border-control bg-card px-5 py-3 text-[15px] font-medium text-ink hover:bg-raised sm:w-auto"
                    >
                      <CalendarPlus className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                      <span>{QUIZ_COPY.resultCtaIcs}</span>
                    </a>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px]">
                  <a
                    href="#reminder"
                    className="inline-flex min-h-[44px] items-center font-medium text-accent underline decoration-accent-border underline-offset-4 hover:text-accent-hover sm:min-h-0"
                  >
                    {QUIZ_COPY.resultCtaReminder}
                  </a>
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-ink-secondary hover:text-ink sm:min-h-0"
                  >
                    <RotateCcw className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    <span>{QUIZ_COPY.resetLabel}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
