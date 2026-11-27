import { useMemo } from 'react';
import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import { AECO_PHASES, AecoPhaseCode } from '../data/aecoRoles';
import { RACI_MATRIX_ROWS, RACI_ROLE_COLUMNS, RaciCode } from '../data/aecoWorkflows';

interface PhaseMatrixViewProps {
  phaseFilter: 'ALL' | AecoPhaseCode;
  onChangePhaseFilter: (phase: 'ALL' | AecoPhaseCode) => void;
  selectedRowId: string;
  onSelectRowId: (rowId: string) => void;
  onOpenRoleByCode: (roleCode: string) => void;
}

const RACI_STYLES: Record<RaciCode, { cell: string; label: string }> = {
  A: {
    cell: 'bg-[#0F5E62] text-[#FAF8F2] font-bold shadow-xs',
    label: 'Accountable (Final Authority)',
  },
  R: {
    cell: 'bg-[#D6E8E8] text-[#0B4A4E] font-bold border border-[#0F5E62]/30',
    label: 'Responsible (Executes Work)',
  },
  C: {
    cell: 'tactile-raised-sm text-[#4A453E] font-semibold',
    label: 'Consulted (Provides Input)',
  },
  I: {
    cell: 'tactile-inset text-[#7A7367] font-medium',
    label: 'Informed (Kept Updated)',
  },
  '-': {
    cell: 'text-[#B5ADA0]',
    label: 'Not Involved',
  },
};

export function PhaseMatrixView({
  phaseFilter,
  onChangePhaseFilter,
  selectedRowId,
  onSelectRowId,
  onOpenRoleByCode,
}: PhaseMatrixViewProps) {
  const visibleRows = useMemo(() => {
    if (phaseFilter === 'ALL') return RACI_MATRIX_ROWS;
    return RACI_MATRIX_ROWS.filter((row) => row.phase === phaseFilter);
  }, [phaseFilter]);

  const activeRow =
    visibleRows.find((r) => r.id === selectedRowId) || visibleRows[0] || RACI_MATRIX_ROWS[0];

  const activePhaseInfo = AECO_PHASES.find((p) => p.code === activeRow.phase);
  const sliderIndex =
    phaseFilter === 'ALL' ? 0 : AECO_PHASES.findIndex((p) => p.code === phaseFilter) + 1;

  const handleSliderChange = (val: number) => {
    if (val === 0) {
      onChangePhaseFilter('ALL');
    } else {
      const target = AECO_PHASES[val - 1];
      if (target) onChangePhaseFilter(target.code);
    }
  };

  return (
    <div className="space-y-7">
      {/* Header & Lifecycle Phase Scrubber */}
      <header className="tactile-raised rounded-2xl p-6 lg:p-7 space-y-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F5E62]">
              7-Phase AECO Governance
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#2B2824]">
              Cross-Role Responsibility &amp; Handoff Matrix
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#5F5A51]">
              Inspect exactly who leads, executes, advises, and approves across Pre-Design through
              Operations. Select any deliverable row to examine its contractual handoff rule, or
              click a role code to open its training track.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#0F5E62]" aria-hidden="true" />
            <span className="rounded-lg bg-[#2B2824] px-3 py-1.5 font-mono text-xs font-semibold text-[#FAF8F2]">
              {phaseFilter === 'ALL'
                ? `All 7 Phases (${visibleRows.length} rows)`
                : `${phaseFilter} · ${AECO_PHASES.find((p) => p.code === phaseFilter)?.shortName}`}
            </span>
          </div>
        </div>

        {/* Grooved Lifecycle Phase Scrubber + Quick Filter Buttons */}
        <div className="tactile-inset rounded-xl p-4 space-y-3">
          <input
            type="range"
            min={0}
            max={AECO_PHASES.length}
            step={1}
            value={sliderIndex}
            onChange={(e) => handleSliderChange(Number(e.target.value))}
            aria-label="Scrub project delivery phase filter"
            className="h-2.5 w-full cursor-pointer appearance-none rounded-full bg-[#D5CDBA] accent-[#0F5E62]"
          />
          <div
            role="tablist"
            aria-label="Filter matrix by AECO phase"
            className="grid grid-cols-4 gap-1.5 sm:grid-cols-8"
          >
            <button
              type="button"
              role="tab"
              aria-selected={phaseFilter === 'ALL'}
              onClick={() => onChangePhaseFilter('ALL')}
              className={`rounded-lg px-2 py-1.5 font-mono text-xs font-semibold cursor-pointer transition-all ${
                phaseFilter === 'ALL'
                  ? 'tactile-btn-teal'
                  : 'tactile-btn-ivory text-[#5F5A51]'
              }`}
            >
              All (7)
            </button>
            {AECO_PHASES.map((phase) => {
              const active = phaseFilter === phase.code;
              return (
                <button
                  key={phase.code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangePhaseFilter(phase.code)}
                  className={`rounded-lg px-2 py-1.5 font-mono text-xs font-semibold cursor-pointer transition-all ${
                    active ? 'tactile-btn-teal' : 'tactile-btn-ivory text-[#5F5A51]'
                  }`}
                >
                  {phase.code}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Selected Deliverable Handoff Rule Inspector */}
      <section className="tactile-raised rounded-2xl p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#676156]">
              <span className="rounded-full bg-[#0F5E62] px-2.5 py-0.5 font-mono font-bold text-[#FAF8F2]">
                {activeRow.phase}
              </span>
              <span className="font-semibold text-[#2B2824]">{activePhaseInfo?.name}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{activeRow.standardDoc}</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-[#2B2824]">
              {activeRow.deliverable}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#45413B]">{activeRow.handoffRule}</p>
          </div>

          {/* Explicit RACI Legend */}
          <div className="tactile-inset grid grid-cols-2 gap-x-5 gap-y-2.5 rounded-xl px-4 py-3.5 text-xs shrink-0">
            {(['A', 'R', 'C', 'I'] as const).map((code) => (
              <div key={code} className="flex items-center gap-2">
                <span
                  className={`inline-flex h-5.5 w-5.5 items-center justify-center rounded-md font-mono text-[11px] ${RACI_STYLES[code].cell}`}
                >
                  {code}
                </span>
                <span className="font-medium text-[#4F4A42]">
                  {RACI_STYLES[code].label.split(' ')[0]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabular Responsibility Matrix */}
      <section className="tactile-raised overflow-hidden rounded-2xl p-4 sm:p-5">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] border-separate border-spacing-y-1.5 text-left text-xs">
            <thead>
              <tr className="text-[#5F5A51]">
                <th
                  scope="col"
                  className="w-16 rounded-l-xl bg-[#EAE4D7] px-4 py-3 font-mono font-bold uppercase tracking-wider"
                >
                  Phase
                </th>
                <th
                  scope="col"
                  className="min-w-[260px] bg-[#EAE4D7] px-4 py-3 font-bold uppercase tracking-wider text-[#2B2824]"
                >
                  Key AECO Deliverable
                </th>
                {RACI_ROLE_COLUMNS.map((col, idx) => (
                  <th
                    key={col.key}
                    scope="col"
                    className={`bg-[#EAE4D7] px-1.5 py-3 text-center ${
                      idx === RACI_ROLE_COLUMNS.length - 1 ? 'rounded-r-xl' : ''
                    }`}
                  >
                    <button
                      type="button"
                      title={`Open ${col.full} training track`}
                      onClick={() => onOpenRoleByCode(col.key)}
                      className="tactile-btn-ivory rounded-lg px-2 py-1 font-mono text-[11px] font-bold cursor-pointer"
                    >
                      {col.label}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleRows.map((row) => {
                const isSelected = row.id === activeRow.id;
                return (
                  <tr
                    key={row.id}
                    onClick={() => onSelectRowId(row.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? 'tactile-row-active'
                        : 'bg-[#F5F1E8]/75 hover:bg-[#EFEAE0]'
                    }`}
                  >
                    <td className="rounded-l-xl border-y border-l border-[#DFD7C8] px-4 py-3.5 font-mono font-bold text-[#0F5E62]">
                      {row.phase}
                    </td>
                    <td className="border-y border-[#DFD7C8] px-4 py-3.5">
                      <p className="font-bold text-[#2B2824]">{row.deliverable}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#6B655B]">
                        {row.standardDoc}
                      </p>
                    </td>
                    {RACI_ROLE_COLUMNS.map((col, idx) => {
                      const code = row.assignments[col.key];
                      return (
                        <td
                          key={col.key}
                          className={`border-y border-[#DFD7C8] px-1.5 py-3 text-center ${
                            idx === RACI_ROLE_COLUMNS.length - 1 ? 'rounded-r-xl border-r' : ''
                          }`}
                        >
                          <span
                            title={`${col.full}: ${RACI_STYLES[code].label}`}
                            className={`inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs tabular-nums ${RACI_STYLES[code].cell}`}
                          >
                            {code}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 7-Phase Reference Guide Strip */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {AECO_PHASES.map((phase) => {
          const isCurrent = phaseFilter === phase.code;
          return (
            <button
              key={phase.code}
              type="button"
              onClick={() => {
                onChangePhaseFilter(phase.code);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`rounded-2xl p-5 text-left cursor-pointer transition-all ${
                isCurrent ? 'tactile-btn-teal' : 'tactile-raised-sm hover:-translate-y-0.5'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-xs font-bold ${
                    isCurrent ? 'text-[#A8DFE1]' : 'text-[#0F5E62]'
                  }`}
                >
                  {phase.code}
                </span>
                <ArrowRight
                  className={`h-3.5 w-3.5 ${isCurrent ? 'text-[#FAF8F2]' : 'text-[#8B8477]'}`}
                  aria-hidden="true"
                />
              </div>
              <h3
                className={`mt-1.5 text-sm font-bold ${
                  isCurrent ? 'text-[#FAF8F2]' : 'text-[#2B2824]'
                }`}
              >
                {phase.name}
              </h3>
              <p
                className={`mt-1 text-xs leading-relaxed ${
                  isCurrent ? 'text-[#E3F3F3]' : 'text-[#5F5A51]'
                }`}
              >
                {phase.summary}
              </p>
            </button>
          );
        })}
      </section>
    </div>
  );
}
