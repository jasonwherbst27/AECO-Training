import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import {
  AECO_WORKFLOWS,
  WORKFLOW_GROUPS,
  WORKFLOW_SWIMLANES,
  WorkflowGroup,
} from '../data/aecoWorkflows';

interface WorkflowSimulatorProps {
  initialWorkflowId?: string | null;
}

export function WorkflowSimulator({ initialWorkflowId }: WorkflowSimulatorProps) {
  const [groupFilter, setGroupFilter] = useState<'all' | WorkflowGroup>('all');
  const [workflowId, setWorkflowId] = useState(initialWorkflowId || AECO_WORKFLOWS[0].id);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (initialWorkflowId && AECO_WORKFLOWS.some((w) => w.id === initialWorkflowId)) {
      setGroupFilter('all');
      setWorkflowId(initialWorkflowId);
      setStepIndex(0);
      setIsPlaying(false);
    }
  }, [initialWorkflowId]);

  const filteredWorkflows = useMemo(() => {
    if (groupFilter === 'all') return AECO_WORKFLOWS;
    return AECO_WORKFLOWS.filter((wf) => wf.group === groupFilter);
  }, [groupFilter]);

  const workflow =
    filteredWorkflows.find((w) => w.id === workflowId) ||
    AECO_WORKFLOWS.find((w) => w.id === workflowId) ||
    AECO_WORKFLOWS[0];

  const currentStep = workflow.steps[stepIndex] || workflow.steps[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        if (prev >= workflow.steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isPlaying, workflow.steps.length]);

  const handleSelectGroup = (group: 'all' | WorkflowGroup) => {
    setGroupFilter(group);
    setIsPlaying(false);
    const matching =
      group === 'all' ? AECO_WORKFLOWS : AECO_WORKFLOWS.filter((w) => w.group === group);
    if (matching.length > 0 && !matching.some((w) => w.id === workflowId)) {
      setWorkflowId(matching[0].id);
      setStepIndex(0);
    }
  };

  const handleSelectWorkflow = (id: string) => {
    setWorkflowId(id);
    setStepIndex(0);
    setIsPlaying(false);
  };

  const handleStepBack = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleStepForward = () => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(workflow.steps.length - 1, prev + 1));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIndex(0);
  };

  return (
    <div className="space-y-8">
      {/* Header & Lifecycle Group Filter */}
      <header className="flex flex-col gap-5 border-b border-[#E3E2DC] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
            Interactive AECO Process Simulator · {AECO_WORKFLOWS.length} Full-Lifecycle Workflows
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#181A1B]">
            How Documents &amp; Decisions Move Across Roles
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#565B61]">
            Step through 14 core large-project workflows from Pre-Design programming through permit
            plan check, bidding, RFIs, pay apps, mockups, and 10-month warranty closeout.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter workflows by lifecycle stage"
          className="flex flex-wrap items-center gap-1 rounded-md bg-[#ECEBE6] p-1"
        >
          {WORKFLOW_GROUPS.map((grp) => {
            const active = groupFilter === grp.id;
            return (
              <button
                key={grp.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectGroup(grp.id)}
                className={`rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-white text-[#181A1B] shadow-xs'
                    : 'text-[#565B61] hover:text-[#181A1B]'
                }`}
              >
                {grp.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Compact Workflow Directory Selector Rail */}
      <section aria-label="Select workflow" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7">
        {filteredWorkflows.map((wf, idx) => {
          const isSelected = wf.id === workflow.id;
          return (
            <button
              key={wf.id}
              type="button"
              onClick={() => handleSelectWorkflow(wf.id)}
              className={`rounded-md border px-3 py-2.5 text-left cursor-pointer transition-colors ${
                isSelected
                  ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#181A1B]'
                  : 'border-[#E3E2DC] bg-white text-[#565B61] hover:border-[#1D4ED8]/60 hover:text-[#181A1B]'
              }`}
            >
              <p className="font-mono text-[10px] font-semibold tabular-nums text-[#1D4ED8]">
                {String(idx + 1).padStart(2, '0')} · {wf.phaseRange}
              </p>
              <p className="mt-0.5 truncate text-xs font-semibold text-[#181A1B]">
                {wf.shortTitle}
              </p>
            </button>
          );
        })}
      </section>

      {/* Two-Zone Sandbox Layout (65% Interactive Stage / 35% Concept & Risk Deck) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left/Main Interactive Stage */}
        <section className="flex flex-col justify-between rounded-lg border border-[#E3E2DC] bg-white lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3E2DC] px-6 py-4">
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-semibold text-[#181A1B]">{workflow.title}</h2>
              <p className="mt-0.5 text-xs text-[#565B61]">
                {workflow.groupLabel} · {workflow.phaseRange} · Typical Cycle:{' '}
                {workflow.typicalCycleTime} · Step{' '}
                <span className="font-mono tabular-nums font-medium text-[#181A1B]">
                  {stepIndex + 1} / {workflow.steps.length}
                </span>
              </p>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleStepBack}
                disabled={stepIndex === 0}
                aria-label="Previous step"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D4D3CC] bg-white text-[#181A1B] cursor-pointer hover:bg-[#F0EFEA] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <SkipBack className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (stepIndex >= workflow.steps.length - 1) setStepIndex(0);
                  setIsPlaying((p) => !p);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[#1D4ED8] px-3.5 text-xs font-medium text-white whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#1E40AF]"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Play Flow</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleStepForward}
                disabled={stepIndex >= workflow.steps.length - 1}
                aria-label="Next step"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D4D3CC] bg-white text-[#181A1B] cursor-pointer hover:bg-[#F0EFEA] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <SkipForward className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset workflow"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D4D3CC] bg-white text-[#565B61] cursor-pointer hover:bg-[#F0EFEA] hover:text-[#181A1B]"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="border-b border-[#ECEBE6] bg-[#FAF9F6] px-6 py-3 text-xs text-[#565B61]">
            {workflow.overview}
          </div>

          {/* Interactive Swimlane Stage */}
          <div className="drafting-grid overflow-x-auto p-6">
            <div className="min-w-[640px] space-y-2.5">
              {/* Step Column Headers */}
              <div
                className="grid gap-2 pb-2 text-center"
                style={{
                  gridTemplateColumns: `170px repeat(${workflow.steps.length}, minmax(0, 1fr))`,
                }}
              >
                <div className="text-left font-mono text-[11px] font-medium text-[#565B61]">
                  AECO Role Lane
                </div>
                {workflow.steps.map((step, idx) => {
                  const isCurrent = idx === stepIndex;
                  const isPast = idx < stepIndex;
                  return (
                    <button
                      key={step.stepNumber}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setStepIndex(idx);
                      }}
                      className={`rounded px-2 py-1 font-mono text-[11px] tabular-nums cursor-pointer transition-colors ${
                        isCurrent
                          ? 'bg-[#1D4ED8] font-semibold text-white'
                          : isPast
                            ? 'bg-[#DBEAFE] text-[#1E40AF]'
                            : 'bg-white/80 text-[#565B61] hover:bg-white'
                      }`}
                    >
                      Step {step.stepNumber}
                    </button>
                  );
                })}
              </div>

              {/* Role Swimlanes */}
              {WORKFLOW_SWIMLANES.map((lane) => {
                const isActiveLane = currentStep.actorLane === lane.id;
                const laneUsed = workflow.steps.some((s) => s.actorLane === lane.id);

                return (
                  <div
                    key={lane.id}
                    className={`grid items-center gap-2 rounded-md border px-3 py-2.5 transition-colors ${
                      isActiveLane
                        ? 'border-[#1D4ED8] bg-[#EFF6FF]/90'
                        : laneUsed
                          ? 'border-[#E3E2DC] bg-white/90'
                          : 'border-[#ECEBE6] bg-white/45 opacity-55'
                    }`}
                    style={{
                      gridTemplateColumns: `158px repeat(${workflow.steps.length}, minmax(0, 1fr))`,
                    }}
                  >
                    <div className="pr-2">
                      <p className="text-xs font-semibold text-[#181A1B]">{lane.shortLabel}</p>
                      <p className="truncate text-[11px] text-[#565B61]">{lane.roles}</p>
                    </div>

                    {workflow.steps.map((step, idx) => {
                      const matchesLane = step.actorLane === lane.id;
                      const isCurrent = idx === stepIndex;
                      const isVisited = idx < stepIndex;

                      if (!matchesLane) {
                        return (
                          <div
                            key={`${lane.id}-${step.stepNumber}`}
                            className="flex h-12 items-center justify-center"
                          >
                            <span className="h-px w-full bg-[#E3E2DC]/60" aria-hidden="true" />
                          </div>
                        );
                      }

                      return (
                        <button
                          key={`${lane.id}-${step.stepNumber}`}
                          type="button"
                          onClick={() => {
                            setIsPlaying(false);
                            setStepIndex(idx);
                          }}
                          className={`relative flex h-12 flex-col items-center justify-center rounded-md border px-2 text-center cursor-pointer transition-transform duration-150 ${
                            isCurrent
                              ? 'scale-[1.03] border-[#1D4ED8] bg-[#1D4ED8] text-white shadow-sm'
                              : isVisited
                                ? 'border-[#93C5FD] bg-[#EFF6FF] text-[#1E40AF]'
                                : 'border-[#D4D3CC] bg-white text-[#181A1B] hover:border-[#1D4ED8]'
                          }`}
                        >
                          <span className="font-mono text-[10px] font-semibold tabular-nums">
                            {step.typicalSla}
                          </span>
                          <span className="line-clamp-1 text-[11px] font-medium leading-tight">
                            {step.title.split(' ').slice(0, 2).join(' ')}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step Sequence Footer Rail */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E3E2DC] bg-[#FAF9F6] px-6 py-3.5 text-xs text-[#565B61]">
            <span className="font-medium text-[#181A1B]">
              Ball-in-Court: <span className="text-[#1D4ED8]">{currentStep.actorRole}</span>
            </span>
            <span className="font-mono tabular-nums">
              Standard Citation: {currentStep.standardReference}
            </span>
          </div>
        </section>

        {/* Right Companion Concept & Risk Deck */}
        <aside className="flex flex-col justify-between rounded-lg border border-[#E3E2DC] bg-white p-6 lg:col-span-4 space-y-5">
          <div className="space-y-5">
            <div>
              <p className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                Step {currentStep.stepNumber} of {workflow.steps.length} · {currentStep.typicalSla}
              </p>
              <h3 className="mt-1.5 text-xl font-semibold text-[#181A1B]">{currentStep.title}</h3>
              <p className="mt-1 text-xs text-[#565B61]">Owner: {currentStep.actorRole}</p>
            </div>

            <p className="text-sm leading-relaxed text-[#383C40]">{currentStep.actionSummary}</p>

            <div className="rounded-md border border-[#E3E2DC] bg-[#F7F7F5] p-3.5">
              <p className="text-[11px] font-medium text-[#565B61]">Primary Document Artifact</p>
              <p className="mt-0.5 text-sm font-semibold text-[#181A1B]">
                {currentStep.documentArtifact}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#565B61]">
                Ref: {currentStep.standardReference}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <p className="text-xs font-semibold text-[#181A1B]">Required Inputs</p>
                <ul className="mt-1.5 space-y-1 text-xs text-[#565B61]">
                  {currentStep.inputs.map((inp) => (
                    <li key={inp} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#1D4ED8]" />
                      <span>{inp}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#181A1B]">Handoff Outputs</p>
                <ul className="mt-1.5 space-y-1 text-xs text-[#565B61]">
                  {currentStep.outputs.map((out) => (
                    <li key={out} className="flex items-start gap-2">
                      <ArrowRight
                        className="mt-0.5 h-3 w-3 shrink-0 text-[#047857]"
                        aria-hidden="true"
                      />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Risk Trap Callout */}
            <div className="rounded-md border border-[#FCD34D] bg-[#FFFBEB] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#92400E]">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Common AECO Risk Trap</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#78350F]">
                {currentStep.riskTrap}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#ECEBE6] pt-4">
            <button
              type="button"
              onClick={handleStepBack}
              disabled={stepIndex === 0}
              className="text-xs font-medium text-[#565B61] cursor-pointer hover:text-[#181A1B] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous Step
            </button>
            <button
              type="button"
              onClick={handleStepForward}
              disabled={stepIndex >= workflow.steps.length - 1}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] cursor-pointer hover:text-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Next Handoff</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
