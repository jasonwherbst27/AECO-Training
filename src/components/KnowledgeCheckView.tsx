import { useMemo } from 'react';
import { CheckCircle2, RotateCcw, AlertCircle, ArrowRight } from 'lucide-react';
import { AECO_ROLES, ALL_SCENARIOS } from '../data/aecoRoles';

interface KnowledgeCheckViewProps {
  roleFilter: string;
  onChangeRoleFilter: (roleId: string) => void;
  answers: Record<string, string>;
  onSelectAnswer: (scenarioId: string, optionId: string) => void;
  onResetAnswers: () => void;
  onOpenRole: (roleId: string) => void;
}

export function KnowledgeCheckView({
  roleFilter,
  onChangeRoleFilter,
  answers,
  onSelectAnswer,
  onResetAnswers,
  onOpenRole,
}: KnowledgeCheckViewProps) {
  const scenarios = useMemo(() => {
    if (roleFilter === 'all') return ALL_SCENARIOS;
    return ALL_SCENARIOS.filter((s) => s.roleId === roleFilter);
  }, [roleFilter]);

  const answeredCount = scenarios.filter((s) => Boolean(answers[s.id])).length;
  const correctCount = scenarios.filter((s) => {
    const picked = answers[s.id];
    if (!picked) return false;
    return s.options.some((o) => o.id === picked && o.isCorrect);
  }).length;
  const alignmentPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  return (
    <div className="space-y-7">
      <header className="tactile-raised flex flex-col gap-5 rounded-2xl p-6 lg:flex-row lg:items-end lg:justify-between lg:p-7">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F5E62]">
            AECO Standard-of-Care Assessment
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#2B2824]">
            Applied Project Scenarios &amp; Decision Lab
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#5F5A51]">
            Test practical judgment across architectural studio management, technical detailing,
            BIM governance, construction administration, and multi-party AECO contracts.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label htmlFor="quiz-role-filter" className="sr-only">
            Filter scenarios by role
          </label>
          <select
            id="quiz-role-filter"
            value={roleFilter}
            onChange={(e) => onChangeRoleFilter(e.target.value)}
            className="tactile-input rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#2B2824] cursor-pointer"
          >
            <option value="all">All AECO Roles ({ALL_SCENARIOS.length} Scenarios)</option>
            {AECO_ROLES.map((role) => (
              <option key={role.id} value={role.id}>
                {role.code}: {role.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={onResetAnswers}
            disabled={Object.keys(answers).length === 0}
            className="tactile-btn-ivory inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#0F5E62]" aria-hidden="true" />
            <span>Reset Answers</span>
          </button>
        </div>
      </header>

      {/* Tactile Score Summary Strip */}
      <section className="tactile-raised grid grid-cols-1 divide-y divide-[#DFD7C8] rounded-2xl sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="p-5 lg:p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
            Scenarios Attempted
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#2B2824]">
            {answeredCount} / {scenarios.length}
          </p>
          <div className="tactile-inset mt-3 h-2.5 w-full overflow-hidden rounded-full p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0C5357] to-[#197B80] transition-all duration-300"
              style={{
                width: `${scenarios.length > 0 ? Math.round((answeredCount / scenarios.length) * 100) : 0}%`,
              }}
            />
          </div>
        </div>
        <div className="p-5 lg:p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
            Standard-of-Care Alignment
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#0F5E62]">
            {answeredCount > 0 ? `${alignmentPct}%` : 'N/A'}
          </p>
          <p className="mt-1 text-xs text-[#6B655B]">
            {answeredCount > 0
              ? 'Based on completed scenarios above'
              : 'Select an answer below to begin'}
          </p>
        </div>
        <div className="p-5 lg:p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
            Correct Responses
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#0F6B54]">
            {correctCount}
          </p>
          <p className="mt-1 text-xs text-[#6B655B]">U.S. AIA &amp; field practice benchmarks</p>
        </div>
      </section>

      {/* Scenario Cards */}
      <div className="space-y-6">
        {scenarios.map((scenario, idx) => {
          const pickedId = answers[scenario.id];
          const pickedOpt = scenario.options.find((o) => o.id === pickedId);

          return (
            <article
              key={scenario.id}
              className="tactile-raised rounded-2xl p-6 lg:p-7 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#0F5E62] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#FAF8F2] tabular-nums">
                    Scenario {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="tactile-inset rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#5F5A51]">
                    {scenario.phase} Phase
                  </span>
                  <span className="font-semibold text-[#5F5A51]">{scenario.roleTitle}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenRole(scenario.roleId)}
                  className="tactile-btn-ivory inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold text-[#0F5E62] cursor-pointer"
                >
                  <span>Review {scenario.roleTitle} Track</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>

              <p className="text-sm leading-relaxed text-[#4F4A42]">{scenario.situation}</p>
              <h2 className="text-base font-bold text-[#2B2824]">{scenario.question}</h2>

              <div className="grid grid-cols-1 gap-3">
                {scenario.options.map((opt) => {
                  const isPicked = pickedId === opt.id;
                  let buttonTone = 'tactile-raised-sm text-[#2B2824]';

                  if (pickedId) {
                    if (opt.isCorrect) {
                      buttonTone = 'tactile-inset border-[#0F5E62]/65 text-[#0B4A4E]';
                    } else if (isPicked && !opt.isCorrect) {
                      buttonTone = 'tactile-inset border-[#9A631B]/65 text-[#7A4B10]';
                    } else {
                      buttonTone = 'tactile-raised-sm opacity-60 text-[#756E62]';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onSelectAnswer(scenario.id, opt.id)}
                      className={`flex items-start gap-3 rounded-xl px-4 py-3.5 text-left text-sm leading-relaxed cursor-pointer transition-all ${buttonTone}`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          isPicked
                            ? 'bg-[#0F5E62] ring-4 ring-[#0F5E62]/18'
                            : 'tactile-inset border border-[#C6BDAC]'
                        }`}
                      >
                        {isPicked && <span className="h-2 w-2 rounded-full bg-[#FAF8F2]" />}
                      </span>
                      <span>
                        <span className="mr-2 font-mono text-xs font-bold uppercase">
                          {opt.id}.
                        </span>
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {pickedOpt && (
                <div
                  className={`rounded-xl p-4 text-sm leading-relaxed ${
                    pickedOpt.isCorrect
                      ? 'bg-[#0F5E62] text-[#FAF8F2] shadow-sm'
                      : 'tactile-inset text-[#4A453E]'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold">
                    {pickedOpt.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-[#F4D092]" aria-hidden="true" />
                        <span className="text-[#F4D092]">
                          Correct: Aligned with AECO Best Practice
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-4 w-4 text-[#9A631B]" aria-hidden="true" />
                        <span className="text-[#9A631B]">
                          Review Needed: Contractual or Coordination Risk
                        </span>
                      </>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed">{pickedOpt.rationale}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
