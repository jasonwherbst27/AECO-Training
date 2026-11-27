import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AECO_PHASES, AecoPhaseCode } from '../data/aecoRoles';
import { RACI_MATRIX_ROWS, RACI_ROLE_COLUMNS, RaciCode } from '../data/aecoWorkflows';

interface PhaseMatrixViewProps {
  onOpenRoleByCode: (roleCode: string) => void;
}

const RACI_STYLES: Record<RaciCode, { cell: string; label: string }> = {
  A: {
    cell: 'bg-[#1D4ED8] text-white font-semibold',
    label: 'Accountable (Final Authority)',
  },
  R: {
    cell: 'bg-[#DBEAFE] text-[#1E3A8A] font-semibold',
    label: 'Responsible (Executes Work)',
  },
  C: {
    cell: 'bg-[#F0EFEA] text-[#181A1B] font-medium',
    label: 'Consulted (Provides Input)',
  },
  I: {
    cell: 'bg-white text-[#6B7280] font-normal',
    label: 'Informed (Kept Updated)',
  },
  '-': {
    cell: 'bg-white text-[#C5C4BC]',
    label: 'Not Involved',
  },
};

export function PhaseMatrixView({ onOpenRoleByCode }: PhaseMatrixViewProps) {
  const [phaseFilter, setPhaseFilter] = useState<'ALL' | AecoPhaseCode>('ALL');
  const [selectedRowId, setSelectedRowId] = useState<string>(RACI_MATRIX_ROWS[0].id);

  const visibleRows = useMemo(() => {
    if (phaseFilter === 'ALL') return RACI_MATRIX_ROWS;
    return RACI_MATRIX_ROWS.filter((row) => row.phase === phaseFilter);
  }, [phaseFilter]);

  const activeRow =
    visibleRows.find((r) => r.id === selectedRowId) || visibleRows[0] || RACI_MATRIX_ROWS[0];

  const activePhaseInfo = AECO_PHASES.find((p) => p.code === activeRow.phase);

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-5 border-b border-[#E3E2DC] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#1D4ED8]">
            7-Phase AECO Governance
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#181A1B]">
            Cross-Role Responsibility &amp; Handoff Matrix
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#565B61]">
            Inspect exactly who leads, executes, advises, and approves across Pre-Design through
            Operations. Select any deliverable row to examine its contractual handoff rule, or
            click a role code to open its training track.
          </p>
        </div>

        {/* Phase Filter Segmented Bar */}
        <div
          role="tablist"
          aria-label="Filter matrix by AECO phase"
          className="flex flex-wrap items-center gap-1 rounded-md bg-[#ECEBE6] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={phaseFilter === 'ALL'}
            onClick={() => setPhaseFilter('ALL')}
            className={`rounded px-2.5 py-1.5 font-mono text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              phaseFilter === 'ALL'
                ? 'bg-white text-[#181A1B] shadow-xs'
                : 'text-[#565B61] hover:text-[#181A1B]'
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
                onClick={() => setPhaseFilter(phase.code)}
                className={`rounded px-2.5 py-1.5 font-mono text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-white text-[#181A1B] shadow-xs'
                    : 'text-[#565B61] hover:text-[#181A1B]'
                }`}
              >
                {phase.code}
              </button>
            );
          })}
        </div>
      </header>

      {/* Selected Deliverable Handoff Rule Inspector */}
      <section className="rounded-lg border border-[#E3E2DC] bg-white p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="max-w-3xl">
            <p className="text-xs text-[#565B61]">
              <span className="font-mono font-semibold text-[#1D4ED8]">{activeRow.phase}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{activePhaseInfo?.name}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="font-mono">{activeRow.standardDoc}</span>
            </p>
            <h2 className="mt-1.5 text-xl font-semibold text-[#181A1B]">
              {activeRow.deliverable}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#383C40]">{activeRow.handoffRule}</p>
          </div>

          {/* Explicit RACI Legend (Text + Visual Dual Coding) */}
          <div className="grid grid-cols-2 gap-x-5 gap-y-2 rounded-md border border-[#ECEBE6] bg-[#FAF9F6] px-4 py-3 text-xs shrink-0">
            {(['A', 'R', 'C', 'I'] as const).map((code) => (
              <div key={code} className="flex items-center gap-2">
                <span
                  className={`inline-flex h-5 w-5 items-center justify-center rounded font-mono text-[11px] ${RACI_STYLES[code].cell}`}
                >
                  {code}
                </span>
                <span className="text-[#565B61]">{RACI_STYLES[code].label.split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabular Responsibility Matrix */}
      <section className="overflow-hidden rounded-lg border border-[#E3E2DC] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E3E2DC] bg-[#FAF9F6] text-[#565B61]">
                <th scope="col" className="w-16 px-4 py-3.5 font-mono font-semibold">
                  Phase
                </th>
                <th scope="col" className="min-w-[260px] px-4 py-3.5 font-semibold text-[#181A1B]">
                  Key AECO Deliverable
                </th>
                {RACI_ROLE_COLUMNS.map((col) => (
                  <th key={col.key} scope="col" className="px-2 py-3.5 text-center">
                    <button
                      type="button"
                      title={`Open ${col.full} training track`}
                      onClick={() => onOpenRoleByCode(col.key)}
                      className="rounded px-1.5 py-0.5 font-mono font-semibold text-[#181A1B] cursor-pointer transition-colors hover:bg-[#DBEAFE] hover:text-[#1D4ED8]"
                    >
                      {col.label}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEBE6]">
              {visibleRows.map((row) => {
                const isSelected = row.id === activeRow.id;
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedRowId(row.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#EFF6FF]/65' : 'hover:bg-[#FAF9F6]'
                    }`}
                  >
                    <td className="px-4 py-3.5 font-mono font-semibold text-[#1D4ED8]">
                      {row.phase}
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-[#181A1B]">{row.deliverable}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#565B61]">
                        {row.standardDoc}
                      </p>
                    </td>
                    {RACI_ROLE_COLUMNS.map((col) => {
                      const code = row.assignments[col.key];
                      return (
                        <td key={col.key} className="px-2 py-3 text-center">
                          <span
                            title={`${col.full}: ${RACI_STYLES[code].label}`}
                            className={`inline-flex h-7 w-7 items-center justify-center rounded font-mono text-xs tabular-nums ${RACI_STYLES[code].cell}`}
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
        {AECO_PHASES.map((phase) => (
          <button
            key={phase.code}
            type="button"
            onClick={() => setPhaseFilter(phase.code)}
            className={`rounded-lg border p-4 text-left cursor-pointer transition-colors ${
              phaseFilter === phase.code
                ? 'border-[#1D4ED8] bg-[#EFF6FF]/50'
                : 'border-[#E3E2DC] bg-white hover:border-[#1D4ED8]/60'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-[#1D4ED8]">{phase.code}</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#8A8F94]" aria-hidden="true" />
            </div>
            <h3 className="mt-1.5 text-sm font-semibold text-[#181A1B]">{phase.name}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#565B61]">{phase.summary}</p>
          </button>
        ))}
      </section>
    </div>
  );
}
