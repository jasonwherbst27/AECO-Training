import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, AlertCircle } from 'lucide-react';
import { AECO_ROLES, ALL_SCENARIOS } from '../data/aecoRoles';

interface KnowledgeCheckViewProps {
  answers: Record<string, string>;
  onSelectAnswer: (scenarioId: string, optionId: string) => void;
  onResetAnswers: () => void;
  onOpenRole: (roleId: string) => void;
}

export function KnowledgeCheckView({
  answers,
  onSelectAnswer,
  onResetAnswers,
  onOpenRole,
}: KnowledgeCheckViewProps) {
  const [roleFilter, setRoleFilter] = useState<string>('all');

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

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-5 border-b border-[#E3E2DC] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#1D4ED8]">
            AECO Standard-of-Care Assessment
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#181A1B]">
            Applied Project Scenarios &amp; Decision Lab
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#565B61]">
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
            onChange={(e) => setRoleFilter(e.target.value)}
            className="rounded-md border border-[#D4D3CC] bg-white px-3.5 py-2 text-xs font-medium text-[#181A1B]"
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
            className="inline-flex items-center gap-1.5 rounded-md border border-[#D4D3CC] bg-white px-3.5 py-2 text-xs font-medium text-[#181A1B] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#F0EFEA] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Answers</span>
          </button>
        </div>
      </header>

      {/* Score Summary Strip */}
      <section className="grid grid-cols-1 divide-y divide-[#E3E2DC] rounded-lg border border-[#E3E2DC] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="p-5">
          <p className="text-xs text-[#565B61]">Scenarios Attempted</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#181A1B]">
            {answeredCount} / {scenarios.length}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-[#565B61]">Standard-of-Care Alignment</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#181A1B]">
            {answeredCount > 0 ? `${Math.round((correctCount / answeredCount) * 100)}%` : 'N/A'}
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-[#565B61]">Correct Responses</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#047857]">
            {correctCount}
          </p>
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
              className="rounded-lg border border-[#E3E2DC] bg-white p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#565B61]">
                <span className="font-mono tabular-nums">
                  Scenario {String(idx + 1).padStart(2, '0')} · {scenario.phase} Phase ·{' '}
                  {scenario.roleTitle}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenRole(scenario.roleId)}
                  className="font-medium text-[#1D4ED8] cursor-pointer hover:underline"
                >
                  Review {scenario.roleTitle} Track
                </button>
              </div>

              <p className="text-sm leading-relaxed text-[#383C40]">{scenario.situation}</p>
              <h2 className="text-base font-semibold text-[#181A1B]">{scenario.question}</h2>

              <div className="grid grid-cols-1 gap-2.5">
                {scenario.options.map((opt) => {
                  const isPicked = pickedId === opt.id;
                  let buttonTone =
                    'border-[#E3E2DC] bg-[#FAF9F6] text-[#181A1B] hover:border-[#1D4ED8]';

                  if (pickedId) {
                    if (opt.isCorrect) {
                      buttonTone = 'border-[#047857] bg-[#ECFDF5] text-[#064E3B]';
                    } else if (isPicked && !opt.isCorrect) {
                      buttonTone = 'border-[#B45309] bg-[#FFFBEB] text-[#78350F]';
                    } else {
                      buttonTone = 'border-[#ECEBE6] bg-white text-[#8A8F94]';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onSelectAnswer(scenario.id, opt.id)}
                      className={`rounded-md border px-4 py-3 text-left text-sm leading-relaxed cursor-pointer transition-colors ${buttonTone}`}
                    >
                      <span className="mr-2 font-mono text-xs font-semibold uppercase">
                        {opt.id}.
                      </span>
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {pickedOpt && (
                <div className="rounded-md border border-[#E3E2DC] bg-[#F7F7F5] p-4 text-sm leading-relaxed">
                  <div className="flex items-center gap-2 font-semibold">
                    {pickedOpt.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                        <span className="text-[#047857]">
                          Correct: Aligned with AECO Best Practice
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                        <span className="text-[#B45309]">
                          Review Needed: Contractual or Coordination Risk
                        </span>
                      </>
                    )}
                  </div>
                  <p className="mt-1.5 text-[#383C40]">{pickedOpt.rationale}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
