import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FileUp,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  AECO_PHASES,
  AECO_ROLES,
  AecoPhaseCode,
  AecoRole,
  ROLE_CATEGORIES,
  RoleCategory,
} from '../data/aecoRoles';
import { AECO_GLOSSARY } from '../data/aecoGlossary';
import { AECO_WORKFLOWS } from '../data/aecoWorkflows';
import { EditorialImage } from './EditorialImage';
import { ImportedAecoNote } from './HtmlImportModal';
import heroStudioImg from '../assets/images/hero_architecture_studio_1795812095901.jpg';
import oacMeetingImg from '../assets/images/scene_oac_meeting_1795812098428.jpg';
import bimCoordinationImg from '../assets/images/scene_bim_coordination_1795812097501.jpg';
import constructionAdminImg from '../assets/images/scene_construction_admin_1795812096610.jpg';

interface RoleCurriculumViewProps {
  selectedRoleId: string | null;
  onSelectRole: (roleId: string | null) => void;
  completedModules: Record<string, boolean>;
  onToggleModule: (moduleId: string) => void;
  checkedItems: Record<string, boolean>;
  onToggleChecklistItem: (itemKey: string) => void;
  importedNotes: ImportedAecoNote[];
  onOpenImportModal: () => void;
  onJumpToWorkflows: () => void;
}

const INTENSITY_LABELS: Record<0 | 1 | 2 | 3, { label: string; tone: string }> = {
  0: { label: 'Minimal', tone: 'text-[#8A8F94] bg-[#F7F7F5] border-[#E3E2DC]' },
  1: { label: 'Support', tone: 'text-[#565B61] bg-[#F0EFEA] border-[#D7D6CE]' },
  2: { label: 'Active', tone: 'text-[#1E40AF] bg-[#EFF6FF] border-[#BFDBFE]' },
  3: { label: 'Lead', tone: 'text-white bg-[#1D4ED8] border-[#1D4ED8]' },
};

export function RoleCurriculumView({
  selectedRoleId,
  onSelectRole,
  completedModules,
  onToggleModule,
  checkedItems,
  onToggleChecklistItem,
  importedNotes,
  onOpenImportModal,
  onJumpToWorkflows,
}: RoleCurriculumViewProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | RoleCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedRole = useMemo(
    () => AECO_ROLES.find((r) => r.id === selectedRoleId) ?? null,
    [selectedRoleId]
  );

  const filteredRoles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AECO_ROLES.filter((role) => {
      const matchesCat = activeCategory === 'all' || role.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        role.title.toLowerCase().includes(q) ||
        role.code.toLowerCase().includes(q) ||
        role.headline.toLowerCase().includes(q) ||
        role.keyArtifacts.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const totalModules = useMemo(
    () => AECO_ROLES.reduce((sum, role) => sum + role.modules.length, 0),
    []
  );
  const totalCompleted = useMemo(
    () =>
      AECO_ROLES.reduce(
        (sum, role) =>
          sum + role.modules.filter((m) => Boolean(completedModules[m.id])).length,
        0
      ),
    [completedModules]
  );
  const internalRoleCount = useMemo(
    () => AECO_ROLES.filter((role) => role.firmSide === 'Internal Firm Role').length,
    []
  );
  const externalRoleCount = AECO_ROLES.length - internalRoleCount;

  if (selectedRole) {
    return (
      <RoleDetailWorkspace
        key={selectedRole.id}
        role={selectedRole}
        onBack={() => onSelectRole(null)}
        onSelectRole={onSelectRole}
        completedModules={completedModules}
        onToggleModule={onToggleModule}
        checkedItems={checkedItems}
        onToggleChecklistItem={onToggleChecklistItem}
        roleNotes={importedNotes.filter((n) => n.targetRoleId === selectedRole.id)}
      />
    );
  }

  return (
    <div className="space-y-12">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-lg border border-[#E3E2DC] bg-white p-8 lg:col-span-7 lg:p-10">
          <div>
            <p className="font-mono text-xs font-medium text-[#1D4ED8]">
              AECO Practice Curriculum
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#181A1B] sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              Every Role Across the Architecture &amp; AECO Project Lifecycle
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#565B61]">
              Built around U.S. AIA contracts, CSI MasterFormat, and NBIMS-US digital delivery
              standards. Study Project Management and Construction Administration alongside every
              studio, engineering, construction, and operations role an architecture firm works
              with from Pre-Design through handover.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectRole('project-manager')}
              className="inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#1E40AF]"
            >
              <span>Open Project Manager Track</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onSelectRole('construction-administrator')}
              className="inline-flex items-center gap-2 rounded-md border border-[#D4D3CC] bg-white px-5 py-2.5 text-sm font-medium text-[#181A1B] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#F0EFEA]"
            >
              <span>Open Construction Admin Track</span>
            </button>
            <button
              type="button"
              onClick={onJumpToWorkflows}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-[#565B61] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#181A1B]"
            >
              <span>Explore Live Workflows</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <EditorialImage
            src={heroStudioImg}
            alt="Architecture studio drafting table with building scale model, elevation drawings, scale ruler, and material samples"
            caption="Studio-to-field discipline: aligning design intent, technical documentation, and construction administration."
            aspectClass="h-full min-h-[280px] rounded-lg"
          />
        </div>
      </section>

      {/* Full-width 4-column Curriculum Metrics Strip */}
      <section
        aria-label="Curriculum overview"
        className="grid grid-cols-2 divide-y divide-[#E3E2DC] rounded-lg border border-[#E3E2DC] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0"
      >
        <div className="p-5">
          <p className="text-xs text-[#565B61]">AECO Roles Covered</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#181A1B]">
            {AECO_ROLES.length}
          </p>
          <p className="mt-0.5 text-xs text-[#565B61] tabular-nums">
            {internalRoleCount} Internal · {externalRoleCount} External
          </p>
        </div>
        <div className="p-5">
          <p className="text-xs text-[#565B61]">Interactive Workflows</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#181A1B]">
            {AECO_WORKFLOWS.length}
          </p>
          <p className="mt-0.5 text-xs text-[#565B61]">Pre-Design through Warranty</p>
        </div>
        <div className="p-5">
          <p className="text-xs text-[#565B61]">AECO Glossary Terms</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#181A1B]">
            {AECO_GLOSSARY.length}
          </p>
          <p className="mt-0.5 text-xs text-[#565B61]">AIA · CSI · NBIMS-US · IBC</p>
        </div>
        <div className="p-5">
          <p className="text-xs text-[#565B61]">Training Progress</p>
          <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-[#181A1B]">
            {totalCompleted} / {totalModules}
          </p>
          <p className="mt-0.5 text-xs text-[#565B61]">Modules completed</p>
        </div>
      </section>

      {/* Workspace Toolbar: Category Filter + Search + HTML Import Utility */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 border-b border-[#E3E2DC] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter AECO roles by discipline"
            className="flex flex-wrap items-center gap-1 rounded-md bg-[#ECEBE6] p-1"
          >
            {ROLE_CATEGORIES.map((cat) => {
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
                placeholder="Search roles or artifacts..."
                aria-label="Search roles or artifacts"
                className="w-full rounded-md border border-[#D4D3CC] bg-white py-2 pl-9 pr-3 text-sm text-[#181A1B] placeholder:text-[#8A8F94]"
              />
            </div>

            <button
              type="button"
              onClick={onOpenImportModal}
              className="inline-flex items-center gap-2 rounded-md border border-[#D4D3CC] bg-white px-3.5 py-2 text-xs font-medium text-[#181A1B] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
            >
              <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                Import HTML Draft{importedNotes.length > 0 ? ` (${importedNotes.length})` : ''}
              </span>
            </button>
          </div>
        </div>

        {/* Role Cards Grid */}
        {filteredRoles.length === 0 ? (
          <div className="rounded-lg border border-[#E3E2DC] bg-white px-6 py-12 text-center">
            <p className="text-sm font-medium text-[#181A1B]">
              No AECO roles match “{searchQuery}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-3 text-xs font-medium text-[#1D4ED8] cursor-pointer hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredRoles.map((role) => {
              const roleCompletedCount = role.modules.filter(
                (m) => Boolean(completedModules[m.id])
              ).length;
              const pct = Math.round((roleCompletedCount / role.modules.length) * 100);
              const noteCount = importedNotes.filter((n) => n.targetRoleId === role.id).length;

              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => onSelectRole(role.id)}
                  className="group flex flex-col justify-between rounded-lg border border-[#E3E2DC] bg-white p-6 text-left cursor-pointer transition-colors duration-150 hover:border-[#1D4ED8]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs text-[#565B61]">
                      <span className="font-mono font-semibold text-[#1D4ED8]">{role.code}</span>
                      <span>
                        {role.firmSide} · {role.estimatedMinutes} min
                      </span>
                    </div>

                    <h2 className="mt-2.5 text-xl font-semibold tracking-tight text-[#181A1B] group-hover:text-[#1D4ED8] transition-colors">
                      {role.title}
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-[#565B61]">{role.headline}</p>

                    <p className="mt-4 text-xs text-[#565B61]">
                      Peak Phases:{' '}
                      <span className="font-mono font-medium text-[#181A1B]">
                        {role.primaryPhases.join(' / ')}
                      </span>
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#ECEBE6] pt-4">
                    <div className="flex items-center justify-between text-xs text-[#565B61]">
                      <span className="tabular-nums">
                        {roleCompletedCount} of {role.modules.length} modules
                        {noteCount > 0 ? ` · ${noteCount} imported` : ''}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#181A1B] group-hover:text-[#1D4ED8]">
                        <span>Open track</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#ECEBE6]">
                      <div
                        className="h-full bg-[#1D4ED8] transition-transform duration-300 origin-left"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Editorial Field & Studio Proof Strip */}
      <section className="border-t border-[#E3E2DC] pt-10">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#181A1B]">
              Three Key Handoffs in Daily Practice
            </h2>
            <p className="mt-1 text-sm text-[#565B61]">
              Where internal studio staff and external project partners depend on each other most.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="space-y-3">
            <EditorialImage
              src={oacMeetingImg}
              alt="Architect, engineer, and general contractor reviewing drawings and material samples around a conference table"
              aspectClass="aspect-[4/3] rounded-lg"
            />
            <div>
              <p className="text-xs text-[#565B61]">PM · Design Architect · Owner · GC</p>
              <h3 className="mt-1 text-base font-semibold text-[#181A1B]">
                Preconstruction &amp; OAC Alignment
              </h3>
              <p className="mt-1 text-sm text-[#565B61]">
                Reconciling design intent, constructability, material lead times, and Owner decision
                gates before work hits the field.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <EditorialImage
              src={bimCoordinationImg}
              alt="Architectural workstation displaying isometric BIM structural and MEP coordination views"
              aspectClass="aspect-[4/3] rounded-lg"
            />
            <div>
              <p className="text-xs text-[#565B61]">BIM Manager · PA · Spec Writer · Consultants</p>
              <h3 className="mt-1 text-base font-semibold text-[#181A1B]">
                Shared Project Hub &amp; Clash Control
              </h3>
              <p className="mt-1 text-sm text-[#565B61]">
                NBIMS-US and AIA G202 model exchanges uniting architectural detailing, structural
                framing, MEP systems, and COBie asset data.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <EditorialImage
              src={constructionAdminImg}
              alt="Construction Administrator in white hard hat inspecting exposed concrete and steel structure with rolled plans"
              aspectClass="aspect-[4/3] rounded-lg"
            />
            <div>
              <p className="text-xs text-[#565B61]">CA Lead · GC · Commissioning Agent · FM</p>
              <h3 className="mt-1 text-base font-semibold text-[#181A1B]">
                Field Observation &amp; Closeout Verification
              </h3>
              <p className="mt-1 text-sm text-[#565B61]">
                Contractual RFI resolution, submittal review language, objective site observation,
                and verified commissioning turnover.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

interface RoleDetailWorkspaceProps {
  role: AecoRole;
  onBack: () => void;
  onSelectRole: (roleId: string) => void;
  completedModules: Record<string, boolean>;
  onToggleModule: (moduleId: string) => void;
  checkedItems: Record<string, boolean>;
  onToggleChecklistItem: (itemKey: string) => void;
  roleNotes: ImportedAecoNote[];
}

function RoleDetailWorkspace({
  role,
  onBack,
  onSelectRole,
  completedModules,
  onToggleModule,
  checkedItems,
  onToggleChecklistItem,
  roleNotes,
}: RoleDetailWorkspaceProps) {
  const [selectedPhase, setSelectedPhase] = useState<AecoPhaseCode>(
    role.primaryPhases[0] || 'PD'
  );
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    role.modules.forEach((m, idx) => {
      initial[m.id] = idx === 0;
    });
    return initial;
  });
  const [scenarioAnswer, setScenarioAnswer] = useState<Record<string, string>>({});

  const roleIdx = AECO_ROLES.findIndex((r) => r.id === role.id);
  const prevRole = roleIdx > 0 ? AECO_ROLES[roleIdx - 1] : null;
  const nextRole = roleIdx < AECO_ROLES.length - 1 ? AECO_ROLES[roleIdx + 1] : null;

  const activePhaseDetail =
    role.phaseEngagement.find((p) => p.phase === selectedPhase) || role.phaseEngagement[0];
  const activePhaseMeta = AECO_PHASES.find((p) => p.code === activePhaseDetail.phase);

  const completedInRole = role.modules.filter((m) => Boolean(completedModules[m.id])).length;

  const toggleExpand = (modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  return (
    <div className="space-y-8">
      {/* Top Return & Role Switcher Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3E2DC] pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#565B61] cursor-pointer transition-colors hover:text-[#181A1B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All AECO Roles</span>
        </button>

        <div className="flex items-center gap-2">
          {prevRole && (
            <button
              type="button"
              onClick={() => onSelectRole(prevRole.id)}
              className="rounded-md border border-[#D4D3CC] bg-white px-3 py-1.5 text-xs font-medium text-[#181A1B] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#F0EFEA]"
            >
              Prev: {prevRole.code}
            </button>
          )}
          {nextRole && (
            <button
              type="button"
              onClick={() => onSelectRole(nextRole.id)}
              className="rounded-md border border-[#D4D3CC] bg-white px-3 py-1.5 text-xs font-medium text-[#181A1B] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#F0EFEA]"
            >
              Next: {nextRole.code}
            </button>
          )}
        </div>
      </div>

      {/* Two-Zone Deep Dive Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Main Learning Stage (Left 8 cols) */}
        <div className="space-y-8 lg:col-span-8">
          <header>
            <p className="text-xs text-[#565B61]">
              <span className="font-mono font-semibold text-[#1D4ED8]">{role.code}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{role.firmSide}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{role.categoryLabel}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="tabular-nums">{role.estimatedMinutes} min study</span>
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#181A1B] sm:text-4xl">
              {role.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#565B61]">{role.overview}</p>
          </header>

          {/* Contractual Scope vs. Out-of-Scope Boundaries */}
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-lg border border-[#E3E2DC] bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#181A1B]">
                <ShieldCheck className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                <h2>Core Accountability &amp; Ownership</h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#565B61]">
                {role.owns.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#047857]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[#E3E2DC] bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#181A1B]">
                <ShieldAlert className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
                <h2>Contractual &amp; Standard-of-Care Boundaries</h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#565B61]">
                {role.doesNotOwn.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45309]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Interactive 7-Phase Involvement Strip */}
          <section className="rounded-lg border border-[#E3E2DC] bg-white p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-semibold text-[#181A1B]">
                AECO Phase Involvement Profile
              </h2>
              <span className="text-xs text-[#565B61]">
                Select any phase to inspect deliverables
              </span>
            </div>

            <div className="mt-4 grid grid-cols-7 gap-2">
              {role.phaseEngagement.map((item) => {
                const isSelected = item.phase === activePhaseDetail.phase;
                const intensityMeta = INTENSITY_LABELS[item.intensity];
                return (
                  <button
                    key={item.phase}
                    type="button"
                    onClick={() => setSelectedPhase(item.phase)}
                    className={`flex flex-col items-center rounded-md border px-2 py-3 text-center cursor-pointer transition-colors ${
                      intensityMeta.tone
                    } ${isSelected ? 'ring-2 ring-[#181A1B] ring-offset-1' : ''}`}
                  >
                    <span className="font-mono text-xs font-semibold">{item.phase}</span>
                    <span className="mt-1 text-[11px] font-medium">{intensityMeta.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-md border border-[#E3E2DC] bg-[#F7F7F5] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#565B61]">
                <span className="font-semibold text-[#181A1B]">
                  {activePhaseDetail.phase}: {activePhaseMeta?.name}
                </span>
                <span className="font-mono">
                  Engagement: {INTENSITY_LABELS[activePhaseDetail.intensity].label}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[#181A1B]">{activePhaseDetail.focus}</p>
            </div>
          </section>

          {/* Training Modules */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-semibold text-[#181A1B]">Role Training Modules</h2>
              <span className="font-mono text-xs tabular-nums text-[#565B61]">
                {completedInRole} / {role.modules.length} completed
              </span>
            </div>

            <div className="space-y-4">
              {role.modules.map((mod) => {
                const isExpanded = Boolean(expandedModules[mod.id]);
                const isComplete = Boolean(completedModules[mod.id]);

                return (
                  <article
                    key={mod.id}
                    className="rounded-lg border border-[#E3E2DC] bg-white overflow-hidden"
                  >
                    <div className="flex items-start justify-between gap-4 p-5">
                      <button
                        type="button"
                        onClick={() => toggleExpand(mod.id)}
                        aria-expanded={isExpanded}
                        className="flex-1 text-left cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#565B61]">
                          <span className="tabular-nums">{mod.durationMinutes} min</span>
                          <span aria-hidden="true">·</span>
                          <span>{mod.standardReferences.join(' / ')}</span>
                          {isComplete && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 font-medium text-[#047857]">
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Completed
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="mt-1.5 text-lg font-semibold text-[#181A1B]">{mod.title}</h3>
                        <p className="mt-1 text-sm text-[#565B61]">{mod.summary}</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleExpand(mod.id)}
                        aria-label={isExpanded ? 'Collapse module' : 'Expand module'}
                        className="mt-1 rounded-md p-2 text-[#565B61] cursor-pointer hover:bg-[#F0EFEA] hover:text-[#181A1B]"
                      >
                        {isExpanded ? (
                          <ChevronUp className="h-5 w-5" />
                        ) : (
                          <ChevronDown className="h-5 w-5" />
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="border-t border-[#ECEBE6] bg-[#FAF9F6] px-5 py-5 space-y-5">
                        <div>
                          <h4 className="text-xs font-semibold text-[#181A1B]">
                            Core Practice Principles
                          </h4>
                          <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#383C40]">
                            {mod.keyTakeaways.map((point) => (
                              <li key={point} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1D4ED8]" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-xs font-semibold text-[#181A1B]">
                            Interactive Practice Checklist
                          </h4>
                          <div className="mt-2.5 space-y-2">
                            {mod.checklist.map((item, idx) => {
                              const itemKey = `${mod.id}-chk-${idx}`;
                              const checked = Boolean(checkedItems[itemKey]);
                              return (
                                <label
                                  key={itemKey}
                                  className="flex items-start gap-3 rounded-md border border-[#E3E2DC] bg-white px-3.5 py-2.5 text-sm text-[#181A1B] cursor-pointer hover:border-[#1D4ED8]/50"
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => onToggleChecklistItem(itemKey)}
                                    className="mt-1 h-4 w-4 rounded border-[#C9C7BE] accent-[#1D4ED8]"
                                  />
                                  <span className={checked ? 'line-through text-[#8A8F94]' : ''}>
                                    {item}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E3E2DC] pt-4">
                          <span className="font-mono text-xs text-[#565B61]">
                            References: {mod.standardReferences.join(' · ')}
                          </span>
                          <button
                            type="button"
                            onClick={() => onToggleModule(mod.id)}
                            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                              isComplete
                                ? 'border border-[#047857] bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5]'
                                : 'bg-[#181A1B] text-white hover:bg-[#1D4ED8]'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{isComplete ? 'Completed' : 'Mark Module Complete'}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </section>

          {/* Imported HTML Custom Notes (if any assigned to this role) */}
          {roleNotes.length > 0 && (
            <section className="space-y-3 border-t border-[#E3E2DC] pt-6">
              <h2 className="text-lg font-semibold text-[#181A1B]">
                Imported Firm Training Notes ({roleNotes.length})
              </h2>
              {roleNotes.map((note) => (
                <div
                  key={note.id}
                  className="rounded-lg border border-[#E3E2DC] bg-white p-5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#181A1B]">{note.title}</h3>
                    <span className="text-xs text-[#565B61]">
                      Imported {note.importedAt}
                    </span>
                  </div>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#565B61]">
                    {note.body}
                  </p>
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Companion Concept & Scenario Deck (Right 4 cols) */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-lg border border-[#E3E2DC] bg-white p-6">
            <h2 className="text-sm font-semibold text-[#181A1B]">Key Deliverables &amp; Artifacts</h2>
            <ul className="mt-3.5 divide-y divide-[#ECEBE6] text-sm text-[#383C40]">
              {role.keyArtifacts.map((artifact) => (
                <li key={artifact} className="py-2.5 first:pt-0 last:pb-0">
                  {artifact}
                </li>
              ))}
            </ul>
          </div>

          {/* Inline Role Judgment Scenario */}
          {role.scenarios.map((scenario) => {
            const pickedId = scenarioAnswer[scenario.id];
            const pickedOption = scenario.options.find((o) => o.id === pickedId);

            return (
              <div
                key={scenario.id}
                className="rounded-lg border border-[#E3E2DC] bg-white p-6 space-y-4"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-[#1D4ED8]">
                    Applied Scenario · {scenario.phase} Phase
                  </p>
                  <h2 className="mt-1 text-base font-semibold text-[#181A1B]">
                    Practice Judgment Check
                  </h2>
                </div>

                <p className="text-sm leading-relaxed text-[#383C40]">{scenario.situation}</p>
                <p className="text-sm font-medium text-[#181A1B]">{scenario.question}</p>

                <div className="space-y-2.5">
                  {scenario.options.map((opt) => {
                    const isPicked = pickedId === opt.id;
                    let styleClass =
                      'border-[#E3E2DC] bg-[#FAF9F6] text-[#181A1B] hover:border-[#1D4ED8]';
                    if (pickedId) {
                      if (opt.isCorrect) {
                        styleClass = 'border-[#047857] bg-[#ECFDF5] text-[#064E3B]';
                      } else if (isPicked && !opt.isCorrect) {
                        styleClass = 'border-[#B45309] bg-[#FFFBEB] text-[#78350F]';
                      } else {
                        styleClass = 'border-[#ECEBE6] bg-white text-[#8A8F94]';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setScenarioAnswer((prev) => ({ ...prev, [scenario.id]: opt.id }))
                        }
                        className={`w-full rounded-md border p-3 text-left text-xs leading-relaxed cursor-pointer transition-colors ${styleClass}`}
                      >
                        <span className="font-mono font-semibold uppercase mr-1.5">{opt.id}.</span>
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {pickedOption && (
                  <div className="rounded-md border border-[#E3E2DC] bg-[#F7F7F5] p-3.5 text-xs leading-relaxed text-[#181A1B]">
                    <p
                      className={`font-semibold ${
                        pickedOption.isCorrect ? 'text-[#047857]' : 'text-[#B45309]'
                      }`}
                    >
                      {pickedOption.isCorrect
                        ? 'Aligned with AECO Standard of Care'
                        : 'Contractual / Practice Risk Identified'}
                    </p>
                    <p className="mt-1 text-[#383C40]">{pickedOption.rationale}</p>
                  </div>
                )}
              </div>
            );
          })}
        </aside>
      </div>
    </div>
  );
}
