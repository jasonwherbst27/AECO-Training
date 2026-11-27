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

export interface GlossaryViewState {
  activeCategory: 'all' | GlossaryCategory;
  phaseFilter: 'ALL' | AecoPhaseCode;
  searchQuery: string;
  showAllNotes: boolean;
  showSheetDecoder: boolean;
  selectedPrefix: string;
}

interface GlossaryViewProps {
  state: GlossaryViewState;
  onChangeState: (next: GlossaryViewState) => void;
  onOpenRoleByCode: (roleCode: string) => void;
  onOpenWorkflow: (workflowId: string) => void;
}

export function GlossaryView({
  state,
  onChangeState,
  onOpenRoleByCode,
  onOpenWorkflow,
}: GlossaryViewProps) {
  const {
    activeCategory,
    phaseFilter,
    searchQuery,
    showAllNotes,
    showSheetDecoder,
    selectedPrefix,
  } = state;
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const updateState = (patch: Partial<GlossaryViewState>) => {
    onChangeState({ ...state, ...patch });
  };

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
    <div className="space-y-7">
      {/* Header & Recessed Search Console */}
      <header className="tactile-raised flex flex-col gap-5 rounded-2xl p-6 lg:flex-row lg:items-end lg:justify-between lg:p-7">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F5E62] tabular-nums">
            AECO Field &amp; Studio Reference · {AECO_GLOSSARY.length} Terms
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#2B2824]">
            Large-Project AECO Glossary
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#5F5A51]">
            Plain-English definitions for newcomers paired with large-project field notes for
            experienced staff. Filter by discipline or phase, or jump directly to the linked role
            track and workflow simulation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Tactile Recessed Search Housing */}
          <div className="tactile-raised-sm flex flex-1 items-center gap-2 rounded-2xl p-1.5 sm:w-72 sm:flex-initial">
            <div className="tactile-input flex flex-1 items-center rounded-xl px-3 py-1.5">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => updateState({ searchQuery: e.target.value })}
                placeholder="Search term, acronym, code..."
                aria-label="Search AECO glossary"
                className="w-full bg-transparent text-sm text-[#2B2824] placeholder:text-[#867F72] focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => updateState({ searchQuery: '' })}
              aria-label={searchQuery ? 'Clear glossary search' : 'Search glossary'}
              className="tactile-btn-teal flex h-9 w-9 shrink-0 items-center justify-center rounded-full cursor-pointer"
            >
              <Search className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          <label htmlFor="glossary-phase-filter" className="sr-only">
            Filter terms by AECO phase
          </label>
          <select
            id="glossary-phase-filter"
            value={phaseFilter}
            onChange={(e) =>
              updateState({ phaseFilter: e.target.value as 'ALL' | AecoPhaseCode })
            }
            className="tactile-input rounded-xl px-3.5 py-2.5 text-xs font-semibold text-[#2B2824] cursor-pointer"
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
            onClick={() => updateState({ showAllNotes: !showAllNotes })}
            className={`rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
              showAllNotes ? 'tactile-btn-teal' : 'tactile-btn-ivory'
            }`}
          >
            {showAllNotes ? 'Hide Practice Notes' : 'Expand All Practice Notes'}
          </button>
        </div>
      </header>

      {/* Interactive Drawing Sheet Prefix Decoder (U.S. National CAD Standard) */}
      <section
        aria-label="Drawing sheet prefix decoder"
        className="tactile-raised overflow-hidden rounded-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F5E62]">
              Drawing &amp; Sheet Literacy · U.S. National CAD Standard (NCS)
            </p>
            <h2 className="mt-0.5 text-lg font-bold text-[#2B2824]">
              Interactive Sheet Prefix &amp; Numbering Decoder
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenWorkflow('drawing-sheet-literacy')}
              className="tactile-btn-ivory inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[#0F5E62] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Trace: Reading a Drawing Set</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => updateState({ showSheetDecoder: !showSheetDecoder })}
              aria-expanded={showSheetDecoder}
              className="tactile-btn-ivory inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{showSheetDecoder ? 'Hide Decoder' : 'Show Decoder'}</span>
              {showSheetDecoder ? (
                <ChevronUp className="h-3.5 w-3.5 text-[#0F5E62]" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 text-[#0F5E62]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {showSheetDecoder && (
          <div className="border-t border-[#DFD7C8] px-6 py-5 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              {SHEET_PREFIX_DECODER.map((item) => {
                const isSelected = item.prefix === selectedPrefix;
                return (
                  <button
                    key={item.prefix}
                    type="button"
                    onClick={() => updateState({ selectedPrefix: item.prefix })}
                    className={`rounded-xl px-3.5 py-2 font-mono text-xs font-bold cursor-pointer ${
                      isSelected ? 'tactile-btn-teal' : 'tactile-btn-ivory'
                    }`}
                  >
                    {item.prefix} · {item.discipline.split(' ')[0]}
                  </button>
                );
              })}
            </div>

            <div className="tactile-inset grid grid-cols-1 gap-4 rounded-xl p-5 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-bold text-[#0F5E62]">
                  Prefix {activePrefixInfo.prefix} · {activePrefixInfo.discipline}
                </p>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#2B2824]">
                  {activePrefixInfo.examples}
                </p>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
                  What lives on these sheets
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#47433C]">
                  {activePrefixInfo.whatYouFind}
                </p>
              </div>
              <div className="flex flex-col justify-between gap-3 lg:col-span-3 lg:items-end">
                <span className="font-mono text-[11px] text-[#6B655B] lg:text-right">
                  0xx Code · 1xx Plans · 3xx Sections · 5xx Details · 6xx Schedules
                </span>
                <button
                  type="button"
                  onClick={() => onOpenRoleByCode(activePrefixInfo.ownerRoleCode)}
                  className="tactile-btn-teal inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Role: {activePrefixInfo.ownerRoleLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Recessed Segmented Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter glossary by category"
          className="tactile-inset flex flex-wrap items-center gap-1 rounded-xl p-1.5"
        >
          {GLOSSARY_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => updateState({ activeCategory: cat.id })}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                  active ? 'tactile-btn-teal' : 'text-[#676156] hover:text-[#2B2824]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs font-semibold tabular-nums text-[#676156]">
          Showing {filteredTerms.length} of {AECO_GLOSSARY.length} terms
        </p>
      </div>

      {/* Glossary Entries Grid */}
      {filteredTerms.length === 0 ? (
        <div className="tactile-raised rounded-2xl px-6 py-12 text-center">
          <p className="text-sm font-semibold text-[#2B2824]">
            No AECO terms match your current filters.
          </p>
          <button
            type="button"
            onClick={() =>
              updateState({
                searchQuery: '',
                activeCategory: 'all',
                phaseFilter: 'ALL',
              })
            }
            className="tactile-btn-teal mt-4 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer"
          >
            Reset Glossary Filters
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
                className="tactile-raised-sm flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B655B]">
                        {entry.acronym && (
                          <span className="rounded-full bg-[#0F5E62] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#FAF8F2]">
                            {entry.acronym}
                          </span>
                        )}
                        <span className="font-medium">{categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-[11px]">{entry.phases.join(' / ')}</span>
                      </div>
                      <h2 className="mt-2 text-base font-bold text-[#2B2824]">{entry.term}</h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleItem(entry.id)}
                      aria-expanded={isExpanded}
                      aria-label={
                        isExpanded
                          ? `Collapse practice notes for ${entry.term}`
                          : `Expand practice notes for ${entry.term}`
                      }
                      className="tactile-btn-ivory flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#0F5E62] cursor-pointer"
                    >
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#45413B]">
                    {entry.plainDefinition}
                  </p>

                  {isExpanded && (
                    <div className="tactile-inset mt-3.5 rounded-xl p-3.5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#0F5E62]">
                        In Practice on Large Projects
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A453E]">
                        {entry.inPractice}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DFD7C8] pt-3 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5 text-[#6B655B]">
                    <span className="font-medium">Roles:</span>
                    {entry.relatedRoles.map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => onOpenRoleByCode(code)}
                        className="tactile-btn-ivory rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold cursor-pointer"
                      >
                        {code}
                      </button>
                    ))}
                  </div>

                  {entry.relatedWorkflowId && linkedWorkflowName && (
                    <button
                      type="button"
                      onClick={() => onOpenWorkflow(entry.relatedWorkflowId!)}
                      className="tactile-btn-ivory inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold text-[#0F5E62] whitespace-nowrap shrink-0 cursor-pointer"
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
