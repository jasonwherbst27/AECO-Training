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
  backTargetLabel?: string | null;
  onGoBack?: () => void;
  completedModules: Record<string, boolean>;
  onToggleModule: (moduleId: string) => void;
  checkedItems: Record<string, boolean>;
  onToggleChecklistItem: (itemKey: string) => void;
  importedNotes: ImportedAecoNote[];
  onOpenImportModal: () => void;
  onJumpToWorkflows: () => void;
}

const INTENSITY_LABELS: Record<0 | 1 | 2 | 3, { label: string; tone: string }> = {
  0: { label: 'Minimal', tone: 'tactile-inset text-[#8B8477]' },
  1: { label: 'Support', tone: 'tactile-raised-sm text-[#5F5A51]' },
  2: { label: 'Active', tone: 'tactile-raised-sm border-[#0F5E62]/45 text-[#0F5E62]' },
  3: { label: 'Lead', tone: 'tactile-btn-teal' },
};

function TactileReadinessDial({
  percent,
  label,
  size = 112,
}: {
  percent: number;
  label: string;
  size?: number;
}) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, idx) => {
          const angle = (idx / 24) * 360;
          return (
            <line
              key={idx}
              x1="60"
              y1="4"
              x2="60"
              y2={idx % 6 === 0 ? '10' : '7.5'}
              stroke={idx % 6 === 0 ? '#8B8375' : '#C2B9A8'}
              strokeWidth={idx % 6 === 0 ? '1.6' : '1.1'}
              transform={`rotate(${angle} 60 60)`}
            />
          );
        })}
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#DDD5C6" strokeWidth="8" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#0F5E62"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-300"
        />
      </svg>
      <div className="tactile-dial-cap absolute flex h-[64%] w-[64%] flex-col items-center justify-center rounded-full">
        <span className="font-display text-lg font-bold text-[#2B2824] tabular-nums leading-none">
          {clamped}%
        </span>
        <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#7C7569]">
          {label}
        </span>
      </div>
    </div>
  );
}

export function RoleCurriculumView({
  selectedRoleId,
  onSelectRole,
  backTargetLabel,
  onGoBack,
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
  const overallPct = totalModules > 0 ? Math.round((totalCompleted / totalModules) * 100) : 0;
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
        backTargetLabel={backTargetLabel}
        onGoBack={onGoBack}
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
    <div className="space-y-10">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12">
        <div className="tactile-raised flex flex-col justify-between rounded-2xl p-7 lg:col-span-7 lg:p-10">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F5E62]">
              U.S. AECO Practice Curriculum
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#2B2824] sm:text-4xl lg:text-[40px] lg:leading-[1.12]">
              Every Role Across the Architecture &amp; AECO Project Lifecycle
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5F5A51]">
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
              className="tactile-btn-teal inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Open Project Manager Track</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onSelectRole('construction-administrator')}
              className="tactile-btn-ivory inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Open Construction Admin Track</span>
            </button>
            <button
              type="button"
              onClick={onJumpToWorkflows}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-[#0F5E62] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[#0A464A]"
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
            aspectClass="h-full min-h-[280px] rounded-2xl"
          />
        </div>
      </section>

      {/* Curriculum Metrics + Readiness Dial Strip */}
      <section
        aria-label="Curriculum overview"
        className="tactile-raised grid grid-cols-2 items-center divide-y divide-[#DFD7C8] rounded-2xl sm:grid-cols-4 sm:divide-x sm:divide-y-0"
      >
        <div className="p-5 lg:p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
            AECO Roles Covered
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#2B2824]">
            {AECO_ROLES.length}
          </p>
          <p className="mt-0.5 text-xs text-[#676156] tabular-nums">
            {internalRoleCount} Internal · {externalRoleCount} External
          </p>
        </div>
        <div className="p-5 lg:p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
            Interactive Workflows
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#2B2824]">
            {AECO_WORKFLOWS.length}
          </p>
          <p className="mt-0.5 text-xs text-[#676156]">Pre-Design through Warranty</p>
        </div>
        <div className="p-5 lg:p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
            AECO Glossary Terms
          </p>
          <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#2B2824]">
            {AECO_GLOSSARY.length}
          </p>
          <p className="mt-0.5 text-xs text-[#676156]">AIA · CSI · NBIMS-US · IBC</p>
        </div>
        <div className="flex items-center justify-between gap-3 p-5 lg:p-6">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
              Training Progress
            </p>
            <p className="mt-1.5 font-mono text-2xl font-bold tabular-nums text-[#0F5E62]">
              {totalCompleted} / {totalModules}
            </p>
            <p className="mt-0.5 text-xs text-[#676156]">Modules completed</p>
          </div>
          <div className="hidden xl:block">
            <TactileReadinessDial percent={overallPct} label="Done" size={76} />
          </div>
        </div>
      </section>

      {/* Workspace Toolbar: Recessed Category Tray + Recessed Search Housing + HTML Import */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter AECO roles by discipline"
            className="tactile-inset flex flex-wrap items-center gap-1 rounded-xl p-1.5"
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
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                    active
                      ? 'tactile-btn-teal'
                      : 'text-[#676156] hover:text-[#2B2824]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Tactile Recessed Search Housing */}
            <div className="tactile-raised-sm flex flex-1 items-center gap-2 rounded-2xl p-1.5 sm:w-72 sm:flex-initial">
              <div className="tactile-input flex flex-1 items-center rounded-xl px-3 py-1.5">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search roles or artifacts..."
                  aria-label="Search roles or artifacts"
                  className="w-full bg-transparent text-sm text-[#2B2824] placeholder:text-[#867F72] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={searchQuery ? 'Clear role search' : 'Search roles'}
                className="tactile-btn-ivory flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#0F5E62] cursor-pointer"
              >
                <Search className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenImportModal}
              className="tactile-btn-ivory inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileUp className="h-3.5 w-3.5 text-[#0F5E62]" aria-hidden="true" />
              <span>
                Import HTML Draft{importedNotes.length > 0 ? ` (${importedNotes.length})` : ''}
              </span>
            </button>
          </div>
        </div>

        {/* Role Cards Grid */}
        {filteredRoles.length === 0 ? (
          <div className="tactile-raised rounded-2xl px-6 py-12 text-center">
            <p className="text-sm font-semibold text-[#2B2824]">
              No AECO roles match “{searchQuery}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="tactile-btn-teal mt-4 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              Reset Filters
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
                  className="tactile-raised-sm group flex flex-col justify-between rounded-2xl p-6 text-left cursor-pointer transition-all duration-150 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full bg-[#0F5E62] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#FAF8F2]">
                        {role.code}
                      </span>
                      <span className="text-xs font-medium text-[#756E62]">
                        {role.firmSide} · {role.estimatedMinutes} min
                      </span>
                    </div>

                    <h2 className="mt-3 text-xl font-bold tracking-tight text-[#2B2824] transition-colors group-hover:text-[#0F5E62]">
                      {role.title}
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-[#5F5A51]">{role.headline}</p>

                    <div className="mt-4 flex flex-wrap items-center gap-1.5 text-xs text-[#6B655B]">
                      <span className="font-medium">Peak Phases:</span>
                      {role.primaryPhases.map((phase) => (
                        <span
                          key={phase}
                          className="tactile-inset rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F5E62]"
                        >
                          {phase}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#DFD7C8] pt-4">
                    <div className="flex items-center justify-between text-xs text-[#676156]">
                      <span className="tabular-nums font-medium">
                        {roleCompletedCount} of {role.modules.length} modules
                        {noteCount > 0 ? ` · ${noteCount} imported` : ''}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#0F5E62]">
                        <span>Open track</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="tactile-inset mt-2.5 h-2.5 w-full overflow-hidden rounded-full p-0.5">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0C5357] to-[#197B80] transition-all duration-300"
                        style={{ width: `${pct > 0 ? Math.max(pct, 6) : 0}%` }}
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
      <section className="border-t border-[#D8D0C0] pt-10">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F5E62]">
              Practice Coordination
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#2B2824]">
              Three Key Handoffs in Daily Practice
            </h2>
            <p className="mt-1 text-sm text-[#5F5A51]">
              Where internal studio staff and external project partners depend on each other most.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="tactile-raised-sm space-y-3 rounded-2xl p-4">
            <EditorialImage
              src={oacMeetingImg}
              alt="Architect, engineer, and general contractor reviewing drawings and material samples around a conference table"
              aspectClass="aspect-[4/3] rounded-xl"
            />
            <div className="px-1 pb-1">
              <p className="font-mono text-[11px] font-semibold text-[#0F5E62]">
                PM · Design Architect · Owner · GC
              </p>
              <h3 className="mt-1 text-base font-bold text-[#2B2824]">
                Preconstruction &amp; OAC Alignment
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#5F5A51]">
                Reconciling design intent, constructability, material lead times, and Owner decision
                gates before work hits the field.
              </p>
            </div>
          </div>

          <div className="tactile-raised-sm space-y-3 rounded-2xl p-4">
            <EditorialImage
              src={bimCoordinationImg}
              alt="Architectural workstation displaying isometric BIM structural and MEP coordination views"
              aspectClass="aspect-[4/3] rounded-xl"
            />
            <div className="px-1 pb-1">
              <p className="font-mono text-[11px] font-semibold text-[#0F5E62]">
                BIM Manager · PA · Spec Writer · Consultants
              </p>
              <h3 className="mt-1 text-base font-bold text-[#2B2824]">
                Shared Project Hub &amp; Clash Control
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#5F5A51]">
                NBIMS-US and AIA G202 model exchanges uniting architectural detailing, structural
                framing, MEP systems, and COBie asset data.
              </p>
            </div>
          </div>

          <div className="tactile-raised-sm space-y-3 rounded-2xl p-4">
            <EditorialImage
              src={constructionAdminImg}
              alt="Construction Administrator in white hard hat inspecting exposed concrete and steel structure with rolled plans"
              aspectClass="aspect-[4/3] rounded-xl"
            />
            <div className="px-1 pb-1">
              <p className="font-mono text-[11px] font-semibold text-[#0F5E62]">
                CA Lead · GC · Commissioning Agent · FM
              </p>
              <h3 className="mt-1 text-base font-bold text-[#2B2824]">
                Field Observation &amp; Closeout Verification
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#5F5A51]">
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
  backTargetLabel?: string | null;
  onGoBack?: () => void;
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
  backTargetLabel,
  onGoBack,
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
  const rolePct =
    role.modules.length > 0 ? Math.round((completedInRole / role.modules.length) * 100) : 0;

  const toggleExpand = (modId: string) => {
    setExpandedModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  return (
    <div className="space-y-8">
      {/* Top Return & Role Switcher Bar */}
      <div className="tactile-raised-sm flex flex-wrap items-center justify-between gap-4 rounded-2xl px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          {backTargetLabel && onGoBack && (
            <button
              type="button"
              onClick={onGoBack}
              className="tactile-btn-teal inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to {backTargetLabel}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onBack}
            className="tactile-btn-ivory inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer"
          >
            {!backTargetLabel && <ArrowLeft className="h-3.5 w-3.5 text-[#0F5E62]" aria-hidden="true" />}
            <span>All AECO Roles</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {prevRole && (
            <button
              type="button"
              onClick={() => onSelectRole(prevRole.id)}
              className="tactile-btn-ivory rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Prev: {prevRole.code}
            </button>
          )}
          {nextRole && (
            <button
              type="button"
              onClick={() => onSelectRole(nextRole.id)}
              className="tactile-btn-ivory rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              Next: {nextRole.code}
            </button>
          )}
        </div>
      </div>

      {/* Two-Zone Deep Dive Layout */}
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
        {/* Main Learning Stage (Left 8 cols) */}
        <div className="space-y-7 lg:col-span-8">
          <header className="tactile-raised rounded-2xl p-6 lg:p-8">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full bg-[#0F5E62] px-3 py-1 font-mono font-semibold text-[#FAF8F2]">
                {role.code}
              </span>
              <span className="tactile-inset rounded-full px-3 py-1 font-medium text-[#5F5A51]">
                {role.firmSide}
              </span>
              <span className="tactile-inset rounded-full px-3 py-1 font-medium text-[#5F5A51]">
                {role.categoryLabel}
              </span>
              <span className="tactile-inset rounded-full px-3 py-1 font-mono text-[#5F5A51] tabular-nums">
                {role.estimatedMinutes} min study
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#2B2824] sm:text-4xl">
              {role.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-[#555048]">{role.overview}</p>
          </header>

          {/* Contractual Scope vs. Out-of-Scope Boundaries */}
          <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="tactile-raised rounded-2xl p-6">
              <div className="flex items-center gap-2.5 text-sm font-bold text-[#2B2824]">
                <span className="tactile-inset flex h-8 w-8 items-center justify-center rounded-lg text-[#0F6B54]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2>Core Accountability &amp; Ownership</h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#524D45]">
                {role.owns.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F5E62]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="tactile-raised rounded-2xl p-6">
              <div className="flex items-center gap-2.5 text-sm font-bold text-[#2B2824]">
                <span className="tactile-inset flex h-8 w-8 items-center justify-center rounded-lg text-[#9A631B]">
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2>Contractual &amp; Standard-of-Care Boundaries</h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#524D45]">
                {role.doesNotOwn.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9A631B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Interactive 7-Phase Involvement Strip */}
          <section className="tactile-raised rounded-2xl p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-lg font-bold text-[#2B2824]">
                AECO Phase Involvement Profile
              </h2>
              <span className="text-xs text-[#6B655B]">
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
                    className={`flex flex-col items-center rounded-xl px-2 py-3 text-center cursor-pointer transition-all ${
                      intensityMeta.tone
                    } ${isSelected ? 'ring-2 ring-[#0F5E62] ring-offset-2 ring-offset-[#F2EDE4]' : ''}`}
                  >
                    <span className="font-mono text-xs font-bold">{item.phase}</span>
                    <span className="mt-1 text-[10px] font-semibold">{intensityMeta.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="tactile-inset mt-4 rounded-xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#676156]">
                <span className="font-bold text-[#2B2824]">
                  {activePhaseDetail.phase}: {activePhaseMeta?.name}
                </span>
                <span className="font-mono font-semibold text-[#0F5E62]">
                  Engagement: {INTENSITY_LABELS[activePhaseDetail.intensity].label}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#2B2824]">
                {activePhaseDetail.focus}
              </p>
            </div>
          </section>

          {/* Training Modules */}
          <section className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-xl font-bold text-[#2B2824]">Role Training Modules</h2>
              <span className="font-mono text-xs font-semibold tabular-nums text-[#0F5E62]">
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
                    className="tactile-raised overflow-hidden rounded-2xl"
                  >
                    <div className="flex items-start justify-between gap-4 p-5">
                      <button
                        type="button"
                        onClick={() => toggleExpand(mod.id)}
                        aria-expanded={isExpanded}
                        className="flex-1 text-left cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B655B]">
                          <span className="font-mono tabular-nums font-medium">
                            {mod.durationMinutes} min
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{mod.standardReferences.join(' / ')}</span>
                          {isComplete && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 font-semibold text-[#0F6B54]">
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Completed
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="mt-1.5 text-lg font-bold text-[#2B2824]">{mod.title}</h3>
                        <p className="mt-1 text-sm text-[#5F5A51]">{mod.summary}</p>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleExpand(mod.id)}
                        aria-label={isExpanded ? 'Collapse module' : 'Expand module'}
                        className="tactile-btn-ivory mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#0F5E62] cursor-pointer"
                      >
                        {isExpanded ? (
                          <ChevronUp className="h-4.5 w-4.5" />
                        ) : (
                          <ChevronDown className="h-4.5 w-4.5" />
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="border-t border-[#DFD7C8] bg-[#EAE4D7]/55 px-5 py-5 space-y-5">
                        <div>
                          <h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
                            Core Practice Principles
                          </h4>
                          <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#38342E]">
                            {mod.keyTakeaways.map((point) => (
                              <li key={point} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F5E62]" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
                            Interactive Practice Checklist
                          </h4>
                          <div className="mt-2.5 space-y-2.5">
                            {mod.checklist.map((item, idx) => {
                              const itemKey = `${mod.id}-chk-${idx}`;
                              const checked = Boolean(checkedItems[itemKey]);
                              return (
                                <button
                                  key={itemKey}
                                  type="button"
                                  onClick={() => onToggleChecklistItem(itemKey)}
                                  className={`flex w-full items-start gap-3 rounded-xl px-4 py-3 text-left text-sm transition-all cursor-pointer ${
                                    checked
                                      ? 'tactile-inset text-[#756E62]'
                                      : 'tactile-raised-sm text-[#2B2824]'
                                  }`}
                                >
                                  <span
                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors ${
                                      checked
                                        ? 'bg-[#0F5E62] text-[#FAF8F2] shadow-sm'
                                        : 'tactile-inset border border-[#C6BDAC]'
                                    }`}
                                  >
                                    {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                                  </span>
                                  <span className={checked ? 'line-through' : 'font-medium'}>
                                    {item}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DFD7C8] pt-4">
                          <span className="font-mono text-xs text-[#6B655B]">
                            References: {mod.standardReferences.join(' · ')}
                          </span>
                          <button
                            type="button"
                            onClick={() => onToggleModule(mod.id)}
                            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                              isComplete ? 'tactile-btn-ivory text-[#0F6B54]' : 'tactile-btn-teal'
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

          {/* Imported HTML Custom Notes */}
          {roleNotes.length > 0 && (
            <section className="space-y-3 border-t border-[#D8D0C0] pt-6">
              <h2 className="text-lg font-bold text-[#2B2824]">
                Imported Firm Training Notes ({roleNotes.length})
              </h2>
              {roleNotes.map((note) => (
                <div
                  key={note.id}
                  className="tactile-raised rounded-2xl p-5 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-[#2B2824]">{note.title}</h3>
                    <span className="text-xs text-[#756E62]">
                      Imported {note.importedAt}
                    </span>
                  </div>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#555048]">
                    {note.body}
                  </p>
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Companion Concept & Scenario Deck (Right 4 cols) */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Tactile Track Readiness Dial Card */}
          <div className="tactile-raised rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
                Track Readiness
              </span>
              <span className="font-mono text-xs font-semibold text-[#0F5E62] tabular-nums">
                {completedInRole} / {role.modules.length} modules
              </span>
            </div>
            <div className="my-4 flex justify-center">
              <TactileReadinessDial percent={rolePct} label="Ready" size={124} />
            </div>
            <div className="tactile-inset h-3 w-full overflow-hidden rounded-full p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0C5357] to-[#197B80] transition-all duration-300"
                style={{ width: `${rolePct > 0 ? Math.max(rolePct, 6) : 0}%` }}
              />
            </div>
          </div>

          <div className="tactile-raised rounded-2xl p-6">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
              Key Deliverables &amp; Artifacts
            </h2>
            <ul className="mt-3.5 divide-y divide-[#E2DACB] text-sm text-[#3A3630]">
              {role.keyArtifacts.map((artifact) => (
                <li key={artifact} className="py-2.5 first:pt-0 last:pb-0 font-medium">
                  {artifact}
                </li>
              ))}
            </ul>
          </div>

          {/* Inline Role Judgment Scenarios */}
          {role.scenarios.map((scenario) => {
            const pickedId = scenarioAnswer[scenario.id];
            const pickedOption = scenario.options.find((o) => o.id === pickedId);

            return (
              <div
                key={scenario.id}
                className="tactile-raised rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-[#2B2824]">Practice Judgment Check</h2>
                  <span className="rounded-full bg-[#0F5E62] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#FAF8F2]">
                    {scenario.phase}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#524D45]">{scenario.situation}</p>
                <p className="text-sm font-semibold text-[#2B2824]">{scenario.question}</p>

                <div className="space-y-2.5">
                  {scenario.options.map((opt) => {
                    const isPicked = pickedId === opt.id;
                    let toneClass = 'tactile-raised-sm text-[#2B2824]';
                    if (pickedId) {
                      if (opt.isCorrect) {
                        toneClass = 'tactile-inset border-[#0F5E62]/60 text-[#0B4A4E]';
                      } else if (isPicked && !opt.isCorrect) {
                        toneClass = 'tactile-inset border-[#9A631B]/60 text-[#7A4B10]';
                      } else {
                        toneClass = 'tactile-raised-sm opacity-60 text-[#756E62]';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setScenarioAnswer((prev) => ({ ...prev, [scenario.id]: opt.id }))
                        }
                        className={`flex w-full items-start gap-3 rounded-xl p-3.5 text-left text-xs leading-relaxed cursor-pointer transition-all ${toneClass}`}
                      >
                        <span
                          className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full ${
                            isPicked
                              ? 'bg-[#0F5E62] ring-3 ring-[#0F5E62]/20'
                              : 'tactile-inset border border-[#C6BDAC]'
                          }`}
                        >
                          {isPicked && <span className="h-1.5 w-1.5 rounded-full bg-[#FAF8F2]" />}
                        </span>
                        <span>
                          <span className="font-mono font-bold uppercase mr-1.5">{opt.id}.</span>
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {pickedOption && (
                  <div
                    className={`rounded-xl p-4 text-xs leading-relaxed ${
                      pickedOption.isCorrect
                        ? 'bg-[#0F5E62] text-[#FAF8F2]'
                        : 'tactile-inset text-[#4A453E]'
                    }`}
                  >
                    <p
                      className={`font-bold ${
                        pickedOption.isCorrect ? 'text-[#F4D092]' : 'text-[#9A631B]'
                      }`}
                    >
                      {pickedOption.isCorrect
                        ? 'Aligned with AECO Standard of Care'
                        : 'Contractual / Practice Risk Identified'}
                    </p>
                    <p className="mt-1">{pickedOption.rationale}</p>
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
