import { useState } from 'react';
import { ArrowUpRight, CalendarPlus, Check, RotateCcw, Sparkles } from 'lucide-react';
import {
  type MiniAge,
  type MiniExp,
  type MiniInterest,
  OFFICIAL_URLS,
  QUIZ_COPY,
  STATIC_ICS_PATH,
} from '../data/siteContent';

export function QuizSection() {
  const [age, setAge] = useState<MiniAge | null>(null);
  const [interest, setInterest] = useState<MiniInterest | null>(null);
  const [exp, setExp] = useState<MiniExp | null>(null);

  const isComplete = age !== null && interest !== null && exp !== null;
  const hasAnySelection = age !== null || interest !== null || exp !== null;

  const getVerdict = () => {
    if (age === 'other') {
      return {
        badge: QUIZ_COPY.verdictBadge.otherAge,
        text: QUIZ_COPY.verdicts.otherAge,
        tone: 'bg-purple text-paper',
      };
    }
    if (exp === 'projects') {
      return {
        badge: QUIZ_COPY.verdictBadge.experienced,
        text: QUIZ_COPY.verdicts.experienced,
        tone: 'bg-green text-white',
      };
    }
    return {
      badge: QUIZ_COPY.verdictBadge.starter,
      text: QUIZ_COPY.verdicts.starter,
      tone: 'bg-pink text-white',
    };
  };

  const verdict = isComplete ? getVerdict() : null;

  const resetAll = () => {
    setAge(null);
    setInterest(null);
    setExp(null);
  };

  return (
    <section
      id="check"
      aria-labelledby="check-title"
      className="bg-paper text-purple py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[920px] px-4 sm:px-6">
        <div className="flex items-center gap-3 text-sm font-semibold text-purple/80 mb-6">
          <span className="font-mono-tabular inline-flex items-center rounded-md bg-purple px-2.5 py-0.5 text-xs font-semibold text-yellow">
            {QUIZ_COPY.index}
          </span>
          <span className="h-[2px] w-10 bg-purple/25" aria-hidden="true" />
          <span>{QUIZ_COPY.eyebrow}</span>
        </div>

        <div className="rounded-3xl border-2 border-purple bg-white p-6 sm:p-10 shadow-[6px_6px_0_#2E1D67]">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-6 border-b-2 border-purple/15">
            <div>
              <h2
                id="check-title"
                className="text-[clamp(28px,4vw,42px)] font-extrabold leading-[1.08] tracking-tight text-purple"
              >
                {QUIZ_COPY.title}
              </h2>
              <p className="mt-2.5 max-w-[52ch] text-[16px] font-medium text-purple/90">
                {QUIZ_COPY.subtitle}
              </p>
            </div>

            {hasAnySelection && (
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border-2 border-purple/25 bg-paper px-3.5 py-2 text-sm font-bold text-purple hover:border-purple hover:bg-cream transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>{QUIZ_COPY.resetLabel}</span>
              </button>
            )}
          </div>

          <div className="mt-7 space-y-7">
            {/* Step 1 */}
            <fieldset className="border-0 p-0 m-0">
              <legend className="mb-3 flex items-center gap-2.5 text-[16px] font-extrabold text-purple">
                <span className="font-mono-tabular inline-flex h-6 w-6 items-center justify-center rounded-md bg-orange text-xs font-semibold text-purple">
                  {QUIZ_COPY.stepLabels[0].num}
                </span>
                <span>{QUIZ_COPY.stepLabels[0].label}</span>
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {QUIZ_COPY.ageOptions.map((opt) => {
                  const active = age === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setAge(opt.value)}
                      className={`flex min-h-[48px] items-center justify-between gap-2 rounded-xl border-2 px-4 py-3 text-left text-[15px] font-bold transition-all cursor-pointer ${
                        active
                          ? 'border-purple bg-yellow text-purple shadow-[3px_3px_0_#2E1D67] -translate-y-0.5'
                          : 'border-purple/25 bg-paper text-purple hover:border-purple hover:bg-cream/60'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {active && <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 2 */}
            <fieldset className="border-0 p-0 m-0">
              <legend className="mb-3 flex items-center gap-2.5 text-[16px] font-extrabold text-purple">
                <span className="font-mono-tabular inline-flex h-6 w-6 items-center justify-center rounded-md bg-pink text-xs font-semibold text-white">
                  {QUIZ_COPY.stepLabels[1].num}
                </span>
                <span>{QUIZ_COPY.stepLabels[1].label}</span>
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {QUIZ_COPY.interestOptions.map((opt) => {
                  const active = interest === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setInterest(opt.value)}
                      className={`flex min-h-[48px] items-center justify-between gap-2 rounded-xl border-2 px-4 py-3 text-left text-[15px] font-bold transition-all cursor-pointer ${
                        active
                          ? 'border-purple bg-yellow text-purple shadow-[3px_3px_0_#2E1D67] -translate-y-0.5'
                          : 'border-purple/25 bg-paper text-purple hover:border-purple hover:bg-cream/60'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {active && <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Step 3 */}
            <fieldset className="border-0 p-0 m-0">
              <legend className="mb-3 flex items-center gap-2.5 text-[16px] font-extrabold text-purple">
                <span className="font-mono-tabular inline-flex h-6 w-6 items-center justify-center rounded-md bg-green text-xs font-semibold text-white">
                  {QUIZ_COPY.stepLabels[2].num}
                </span>
                <span>{QUIZ_COPY.stepLabels[2].label}</span>
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {QUIZ_COPY.expOptions.map((opt) => {
                  const active = exp === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setExp(opt.value)}
                      className={`flex min-h-[48px] items-center justify-between gap-2 rounded-xl border-2 px-4 py-3 text-left text-[15px] font-bold transition-all cursor-pointer ${
                        active
                          ? 'border-purple bg-yellow text-purple shadow-[3px_3px_0_#2E1D67] -translate-y-0.5'
                          : 'border-purple/25 bg-paper text-purple hover:border-purple hover:bg-cream/60'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {active && <Check className="h-4 w-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Instant warm personal verdict */}
          <div
            aria-live="polite"
            className="mt-8 rounded-2xl border-2 border-purple bg-cream p-5 sm:p-6"
          >
            {verdict ? (
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${verdict.tone}`}
                >
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>{verdict.badge}</span>
                </span>

                <p className="mt-3.5 text-[16px] sm:text-[17px] font-semibold leading-relaxed text-purple">
                  {verdict.text}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={OFFICIAL_URLS.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brand-shadow inline-flex items-center justify-center gap-2 rounded-xl bg-tg px-5 py-3 text-[15px] font-bold text-white"
                  >
                    <span>{QUIZ_COPY.ctaTelegram}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span className="sr-only"> (откроется в новой вкладке)</span>
                  </a>

                  <a
                    href={STATIC_ICS_PATH}
                    download="yamal-diplomacy-2027-start.ics"
                    className="brand-shadow inline-flex items-center justify-center gap-2 rounded-xl bg-purple px-5 py-3 text-[15px] font-bold text-paper"
                  >
                    <CalendarPlus className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span>{QUIZ_COPY.ctaCalendar}</span>
                  </a>
                </div>
              </div>
            ) : (
              <p className="text-[15px] font-semibold text-purple/85">
                {QUIZ_COPY.hintIncomplete}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
