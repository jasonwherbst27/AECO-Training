import { useMemo, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { AECO_PHASES, AecoPhaseCode } from '../data/aecoRoles';
import {
  AECO_GLOSSARY,
  GLOSSARY_CATEGORIES,
  GlossaryCategory,
} from '../data/aecoGlossary';
import { AECO_WORKFLOWS } from '../data/aecoWorkflows';

interface SheetPrefixEntry {
  prefix: string;
  discipline: string;
  examples: string;
  whatYouFind: string;
  ownerRoleCode: string;
  ownerRoleLabel: string;
}

const SHEET_PREFIX_DECODER: SheetPrefixEntry[] = [
  {
    prefix: 'G',
    discipline: 'General & Code',
    examples: 'G001 Index · G002 Code Summary · G101 Life Safety',
    whatYouFind:
      'Sheet index, symbol legends, IBC occupancy/egress calculations, fire-rating plans, ADA clearances, and phasing maps.',
    ownerRoleCode: 'PA',
    ownerRoleLabel: 'Project Architect',
  },
  {
    prefix: 'C',
    discipline: 'Civil Engineering',
    examples: 'C101 Demolition · C201 Grading · C301 Site Utilities',
    whatYouFind:
      'Site topography, earthwork cut/fill, accessible exterior routes, stormwater detention (SWPPP), and utility tie-ins beyond 5 feet from the building.',
    ownerRoleCode: 'SPEC-C',
    ownerRoleLabel: 'Civil / Specialty',
  },
  {
    prefix: 'L',
    discipline: 'Landscape Architecture',
    examples: 'L101 Hardscape · L201 Planting · L301 Irrigation',
    whatYouFind:
      'Exterior paving, site furnishings, tree/shrub schedules, green-roof soil sections, and irrigation zones.',
    ownerRoleCode: 'SPEC-C',
    ownerRoleLabel: 'Civil / Specialty',
  },
  {
    prefix: 'A',
    discipline: 'Architectural',
    examples: 'A101 Plans · A121 RCPs · A201 Elevations · A301 Sections · A501 Details · A601 Schedules',
    whatYouFind:
      'Floor plans, reflected ceiling plans, exterior elevations, wall sections, waterproofing details, and door/window/partition schedules.',
    ownerRoleCode: 'JC',
    ownerRoleLabel: 'Job Captain / PA',
  },
  {
    prefix: 'I',
    discipline: 'Interiors & FF&E',
    examples: 'I101 Finish Plans · I201 Interior Elevations · I501 Millwork · I601 Finish Schedule',
    whatYouFind:
      'Material/finish layouts, custom reception millwork details, furniture/workstation plans, and OFCI/OFOI equipment coordination.',
    ownerRoleCode: 'ID',
    ownerRoleLabel: 'Interior Designer',
  },
  {
    prefix: 'S',
    discipline: 'Structural Engineering',
    examples: 'S001 Notes · S101 Foundations · S201 Framing · S501 Typical Details',
    whatYouFind:
      'Column grids, footings, concrete slab thicknesses, steel beam sizes, lateral shear walls, braced frames, and connection schedules.',
    ownerRoleCode: 'ENG',
    ownerRoleLabel: 'Structural / MEPFP',
  },
  {
    prefix: 'M',
    discipline: 'Mechanical (HVAC)',
    examples: 'M101 Ductwork · M201 Piping · M501 Details · M601 Equipment Schedules',
    whatYouFind:
      'Air handling units, VAV boxes, supply/return ductwork, chilled/hot water piping, exhaust shafts, and sequences of operation.',
    ownerRoleCode: 'ENG',
    ownerRoleLabel: 'Structural / MEPFP',
  },
  {
    prefix: 'E',
    discipline: 'Electrical & Lighting',
    examples: 'E101 Lighting · E201 Power · E501 One-Line Riser · E601 Panel Schedules',
    whatYouFind:
      'Lighting fixture layouts, branch power circuits, switchgear, emergency generator risers, fire alarm devices, and panelboard schedules.',
    ownerRoleCode: 'ENG',
    ownerRoleLabel: 'Structural / MEPFP',
  },
  {
    prefix: 'P',
    discipline: 'Plumbing',
    examples: 'P101 Domestic Water · P201 Sanitary/Storm · P501 Isometric Risers',
    whatYouFind:
      'Domestic cold/hot water, sanitary waste/vent piping, roof drains, grease interceptors, med-gas risers, and plumbing fixture schedules.',
    ownerRoleCode: 'ENG',
    ownerRoleLabel: 'Structural / MEPFP',
  },
  {
    prefix: 'FP',
    discipline: 'Fire Protection',
    examples: 'FP101 Sprinkler Plans · FP501 Standpipe Riser · FP601 Hydraulic Notes',
    whatYouFind:
      'Automatic sprinkler hazard zones, standpipes, fire pump room layout, and delegated-design hydraulic calculation criteria.',
    ownerRoleCode: 'ENG',
    ownerRoleLabel: 'Structural / MEPFP',
  },
];

interface GlossaryViewProps {
  onOpenRoleByCode: (roleCode: string) => void;
  onOpenWorkflow: (workflowId: string) => void;
}

export function GlossaryView({
  onOpenRoleByCode,
  onOpenWorkflow,
}: GlossaryViewProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | GlossaryCategory>('all');
  const [phaseFilter, setPhaseFilter] = useState<'ALL' | AecoPhaseCode>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllNotes, setShowAllNotes] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [showSheetDecoder, setShowSheetDecoder] = useState(true);
  const [selectedPrefix, setSelectedPrefix] = useState<string>('A');

  const activePrefixInfo =
    SHEET_PREFIX_DECODER.find((item) => item.prefix === selectedPrefix) || SHEET_PREFIX_DECODER[3];

  const workflowTitleById = useMemo(() => {
    const map: Record<string, string> = {};
    for (const wf of AECO_WORKFLOWS) {
      map[wf.id] = wf.shortTitle;
    }
    return map;
  }, []);

  const filteredTerms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AECO_GLOSSARY.filter((entry) => {
      if (activeCategory !== 'all' && entry.category !== activeCategory) return false;
      if (phaseFilter !== 'ALL' && !entry.phases.includes(phaseFilter)) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        (entry.acronym && entry.acronym.toLowerCase().includes(q)) ||
        entry.plainDefinition.toLowerCase().includes(q) ||
        entry.inPractice.toLowerCase().includes(q) ||
        entry.relatedRoles.some((r) => r.toLowerCase().includes(q))
      );
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [activeCategory, phaseFilter, searchQuery]);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-5 border-b border-[#E3E2DC] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
            AECO Field &amp; Studio Reference · {AECO_GLOSSARY.length} Terms
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#181A1B]">
            Large-Project AECO Glossary
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#565B61]">
            Plain-English definitions for newcomers paired with large-project field notes for
            experienced staff. Filter by discipline or phase, or jump directly to the linked role
            track and workflow simulation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64 sm:flex-initial">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8F94]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search term, acronym, code..."
              aria-label="Search AECO glossary"
              className="w-full rounded-md border border-[#D4D3CC] bg-white py-2 pl-9 pr-3 text-sm text-[#181A1B] placeholder:text-[#8A8F94]"
            />
          </div>

          <label htmlFor="glossary-phase-filter" className="sr-only">
            Filter terms by AECO phase
          </label>
          <select
            id="glossary-phase-filter"
            value={phaseFilter}
            onChange={(e) => setPhaseFilter(e.target.value as 'ALL' | AecoPhaseCode)}
            className="rounded-md border border-[#D4D3CC] bg-white px-3 py-2 text-xs font-medium text-[#181A1B]"
          >
            <option value="ALL">All Phases (7)</option>
            {AECO_PHASES.map((p) => (
              <option key={p.code} value={p.code}>
                {p.code}: {p.shortName}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setShowAllNotes((prev) => !prev)}
            className={`rounded-md border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              showAllNotes
                ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                : 'border-[#D4D3CC] bg-white text-[#181A1B] hover:bg-[#F0EFEA]'
            }`}
          >
            {showAllNotes ? 'Hide Practice Notes' : 'Expand All Practice Notes'}
          </button>
        </div>
      </header>

      {/* Interactive Drawing Sheet Prefix Decoder (National CAD Standard) */}
      <section
        aria-label="Drawing sheet prefix decoder"
        className="rounded-lg border border-[#E3E2DC] bg-white"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div>
            <p className="font-mono text-[11px] font-medium text-[#1D4ED8]">
              Drawing &amp; Sheet Literacy · National CAD Standard (NCS)
            </p>
            <h2 className="mt-0.5 text-base font-semibold text-[#181A1B]">
              Interactive Sheet Prefix &amp; Numbering Decoder
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenWorkflow('drawing-sheet-literacy')}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer hover:underline"
            >
              <span>Trace: Reading a Drawing Set</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setShowSheetDecoder((prev) => !prev)}
              aria-expanded={showSheetDecoder}
              className="inline-flex items-center gap-1 rounded border border-[#D4D3CC] bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-[#181A1B] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#F0EFEA]"
            >
              <span>{showSheetDecoder ? 'Hide Decoder' : 'Show Decoder'}</span>
              {showSheetDecoder ? (
                <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {showSheetDecoder && (
          <div className="border-t border-[#ECEBE6] px-5 py-4 space-y-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {SHEET_PREFIX_DECODER.map((item) => {
                const isSelected = item.prefix === selectedPrefix;
                return (
                  <button
                    key={item.prefix}
                    type="button"
                    onClick={() => setSelectedPrefix(item.prefix)}
                    className={`rounded border px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer transition-colors ${
                      isSelected
                        ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                        : 'border-[#E3E2DC] bg-[#FAF9F6] text-[#181A1B] hover:border-[#BFDBFE] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]'
                    }`}
                  >
                    {item.prefix} · {item.discipline.split(' ')[0]}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-4 rounded-md border border-[#ECEBE6] bg-[#FAF9F6] p-4 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-semibold text-[#1D4ED8]">
                  Prefix {activePrefixInfo.prefix} · {activePrefixInfo.discipline}
                </p>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#181A1B]">
                  {activePrefixInfo.examples}
                </p>
              </div>
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold text-[#181A1B]">What lives on these sheets</p>
                <p className="mt-1 text-xs leading-relaxed text-[#565B61]">
                  {activePrefixInfo.whatYouFind}
                </p>
              </div>
              <div className="flex flex-col justify-between gap-2 lg:col-span-2 lg:items-end">
                <span className="text-[11px] text-[#565B61]">
                  0xx Code · 1xx Plans · 3xx Sections · 5xx Details · 6xx Schedules
                </span>
                <button
                  type="button"
                  onClick={() => onOpenRoleByCode(activePrefixInfo.ownerRoleCode)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer hover:underline"
                >
                  <span>Role: {activePrefixInfo.ownerRoleLabel}</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Segmented Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter glossary by category"
          className="flex flex-wrap items-center gap-1 rounded-md bg-[#ECEBE6] p-1"
        >
          {GLOSSARY_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-white text-[#181A1B] shadow-xs'
                    : 'text-[#565B61] hover:text-[#181A1B]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs tabular-nums text-[#565B61]">
          Showing {filteredTerms.length} of {AECO_GLOSSARY.length} terms
        </p>
      </div>

      {/* Glossary Entries Grid */}
      {filteredTerms.length === 0 ? (
        <div className="rounded-lg border border-[#E3E2DC] bg-white px-6 py-12 text-center">
          <p className="text-sm font-medium text-[#181A1B]">
            No AECO terms match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('all');
              setPhaseFilter('ALL');
            }}
            className="mt-3 text-xs font-medium text-[#1D4ED8] cursor-pointer hover:underline"
          >
            Reset glossary filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredTerms.map((entry) => {
            const isExpanded = showAllNotes || Boolean(expandedIds[entry.id]);
            const categoryLabel =
              GLOSSARY_CATEGORIES.find((c) => c.id === entry.category)?.label || entry.category;
            const linkedWorkflowName = entry.relatedWorkflowId
              ? workflowTitleById[entry.relatedWorkflowId]
              : null;

            return (
              <article
                key={entry.id}
                className="flex flex-col justify-between rounded-lg border border-[#E3E2DC] bg-white p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-[#565B61]">
                        {entry.acronym && (
                          <>
                            <span className="font-mono font-semibold text-[#1D4ED8]">
                              {entry.acronym}
                            </span>
                            <span className="mx-1.5" aria-hidden="true">·</span>
                          </>
                        )}
                        <span>{categoryLabel}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span className="font-mono">{entry.phases.join(' / ')}</span>
                      </p>
                      <h2 className="mt-1 text-base font-semibold text-[#181A1B]">{entry.term}</h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleItem(entry.id)}
                      aria-expanded={isExpanded}
                      aria-label={isExpanded ? `Collapse practice notes for ${entry.term}` : `Expand practice notes for ${entry.term}`}
                      className="rounded p-1.5 text-[#565B61] shrink-0 cursor-pointer hover:bg-[#F0EFEA] hover:text-[#181A1B]"
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#383C40]">
                    {entry.plainDefinition}
                  </p>

                  {isExpanded && (
                    <div className="mt-3.5 rounded-md border border-[#ECEBE6] bg-[#FAF9F6] p-3.5">
                      <p className="text-[11px] font-semibold text-[#181A1B]">
                        In Practice on Large Projects
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#565B61]">
                        {entry.inPractice}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#ECEBE6] pt-3 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5 text-[#565B61]">
                    <span>Roles:</span>
                    {entry.relatedRoles.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => onOpenRoleByCode(code)}
                        className="rounded px-1.5 py-0.5 font-mono text-[11px] font-medium text-[#181A1B] bg-[#F0EFEA] cursor-pointer transition-colors hover:bg-[#DBEAFE] hover:text-[#1D4ED8]"
                      >
                        {code}
                      </button>
                    ))}
                  </div>

                  {entry.relatedWorkflowId && linkedWorkflowName && (
                    <button
                      type="button"
                      onClick={() => onOpenWorkflow(entry.relatedWorkflowId!)}
                      className="inline-flex items-center gap-1 font-medium text-[#1D4ED8] whitespace-nowrap shrink-0 cursor-pointer hover:underline"
                    >
                      <span>Trace: {linkedWorkflowName}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
