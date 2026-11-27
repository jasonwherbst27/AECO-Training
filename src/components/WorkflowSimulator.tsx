import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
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
  backTargetLabel?: string | null;
  onGoBack?: () => void;
}

export function WorkflowSimulator({
  initialWorkflowId,
  backTargetLabel,
  onGoBack,
}: WorkflowSimulatorProps) {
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
    <div className="space-y-7">
      {backTargetLabel && onGoBack && (
        <div className="tactile-raised-sm flex items-center justify-between rounded-2xl px-4 py-3">
          <button
            type="button"
            onClick={onGoBack}
            className="tactile-btn-teal inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to {backTargetLabel}</span>
          </button>
        </div>
      )}

      {/* Header & Lifecycle Group Filter */}
      <header className="tactile-raised flex flex-col gap-5 rounded-2xl p-6 lg:flex-row lg:items-end lg:justify-between lg:p-7">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0F5E62] tabular-nums">
            Interactive AECO Process Simulator · {AECO_WORKFLOWS.length} Full-Lifecycle Workflows
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#2B2824]">
            How Documents &amp; Decisions Move Across Roles
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#5F5A51]">
            Step through {AECO_WORKFLOWS.length} core large-project workflows from Pre-Design
            programming and drawing literacy through permit plan check, bidding, RFIs, pay apps,
            occupied renovations, and 10-month warranty closeout.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter workflows by lifecycle stage"
          className="tactile-inset flex flex-wrap items-center gap-1 rounded-xl p-1.5"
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
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                  active ? 'tactile-btn-teal' : 'text-[#676156] hover:text-[#2B2824]'
                }`}
              >
                {grp.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Compact Workflow Directory Selector Rail */}
      <section
        aria-label="Select workflow"
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6"
      >
        {filteredWorkflows.map((wf, idx) => {
          const isSelected = wf.id === workflow.id;
          return (
            <button
              key={wf.id}
              type="button"
              onClick={() => handleSelectWorkflow(wf.id)}
              className={`rounded-xl px-3.5 py-3 text-left cursor-pointer transition-all ${
                isSelected
                  ? 'tactile-btn-teal'
                  : 'tactile-raised-sm text-[#5F5A51] hover:text-[#2B2824]'
              }`}
            >
              <p
                className={`font-mono text-[10px] font-semibold tabular-nums ${
                  isSelected ? 'text-[#A8DFE1]' : 'text-[#0F5E62]'
                }`}
              >
                {String(idx + 1).padStart(2, '0')} · {wf.phaseRange}
              </p>
              <p
                className={`mt-0.5 truncate text-xs font-bold ${
                  isSelected ? 'text-[#FAF8F2]' : 'text-[#2B2824]'
                }`}
              >
                {wf.shortTitle}
              </p>
            </button>
          );
        })}
      </section>

      {/* Two-Zone Sandbox Layout (Interactive Stage / Concept & Risk Deck) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left/Main Interactive Stage */}
        <section className="tactile-raised flex flex-col justify-between overflow-hidden rounded-2xl lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFD7C8] px-6 py-4">
            <div className="min-w-0 flex-1">
              <h2 className="text-lg font-bold text-[#2B2824]">{workflow.title}</h2>
              <p className="mt-0.5 text-xs text-[#676156]">
                {workflow.groupLabel} · {workflow.phaseRange} · Typical Cycle:{' '}
                {workflow.typicalCycleTime} · Step{' '}
                <span className="font-mono tabular-nums font-bold text-[#0F5E62]">
                  {stepIndex + 1} / {workflow.steps.length}
                </span>
              </p>
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleStepBack}
                disabled={stepIndex === 0}
                aria-label="Previous step"
                className="tactile-btn-ivory inline-flex h-9 w-9 items-center justify-center rounded-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
              >
                <SkipBack className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (stepIndex >= workflow.steps.length - 1) setStepIndex(0);
                  setIsPlaying((p) => !p);
                }}
                className="tactile-btn-teal inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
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
                className="tactile-btn-ivory inline-flex h-9 w-9 items-center justify-center rounded-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
              >
                <SkipForward className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset workflow"
                className="tactile-btn-ivory inline-flex h-9 w-9 items-center justify-center rounded-full cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="border-b border-[#DFD7C8] bg-[#EAE4D7]/55 px-6 py-3 text-xs leading-relaxed text-[#5F5A51]">
            {workflow.overview}
          </div>

          {/* Connected Tactile Process Stepper with Floating Callout */}
          <div className="border-b border-[#DFD7C8] px-6 pb-5 pt-14 overflow-x-auto">
            <div className="relative mx-auto flex min-w-[520px] items-start justify-between px-4">
              <div
                aria-hidden="true"
                className="tactile-inset absolute left-9 right-9 top-[17px] h-2 rounded-full"
              />
              <div
                aria-hidden="true"
                className="absolute left-9 top-[19px] h-1 rounded-full bg-[#0F5E62] transition-all duration-300"
                style={{
                  width:
                    workflow.steps.length > 1
                      ? `calc((100% - 4.5rem) * ${stepIndex / (workflow.steps.length - 1)})`
                      : '0%',
                }}
              />
              {workflow.steps.map((step, idx) => {
                const isCurrent = idx === stepIndex;
                const isPast = idx < stepIndex;
                return (
                  <div
                    key={step.stepNumber}
                    className="relative z-10 flex w-24 flex-col items-center text-center"
                  >
                    {isCurrent && (
                      <div className="absolute -top-11 z-20 max-w-[200px] truncate rounded-lg bg-[#2B2824] px-2.5 py-1 text-[11px] font-medium text-[#FAF8F2] shadow-md">
                        <span className="text-[#9FD7D9]">Step {step.stepNumber}:</span>{' '}
                        {step.actorRole}
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#2B2824]"
                        />
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setStepIndex(idx);
                      }}
                      className={`flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold transition-all cursor-pointer ${
                        isCurrent
                          ? 'tactile-btn-teal scale-110 ring-4 ring-[#0F5E62]/20'
                          : isPast
                            ? 'tactile-raised-sm border-[#0F5E62]/55 text-[#0F5E62]'
                            : 'tactile-raised-sm text-[#7A7366] hover:text-[#2B2824]'
                      }`}
                    >
                      {isPast ? <Check className="h-3.5 w-3.5" strokeWidth={2.5} /> : step.stepNumber}
                    </button>
                    <span
                      className={`mt-2 line-clamp-2 text-[11px] leading-tight ${
                        isCurrent ? 'font-bold text-[#2B2824]' : 'font-medium text-[#6C665C]'
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                );
              })}
            </div>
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
                <div className="text-left font-mono text-[11px] font-semibold text-[#676156]">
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
                      className={`rounded-lg px-2 py-1 font-mono text-[11px] font-semibold tabular-nums cursor-pointer transition-all ${
                        isCurrent
                          ? 'tactile-btn-teal'
                          : isPast
                            ? 'tactile-raised-sm text-[#0F5E62]'
                            : 'tactile-inset text-[#6B655B] hover:text-[#2B2824]'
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
                    className={`grid items-center gap-2 rounded-xl px-3 py-2.5 transition-all ${
                      isActiveLane
                        ? 'tactile-raised-sm ring-1 ring-[#0F5E62]/45'
                        : laneUsed
                          ? 'tactile-inset'
                          : 'bg-[#E5DFD3]/55 opacity-55'
                    }`}
                    style={{
                      gridTemplateColumns: `158px repeat(${workflow.steps.length}, minmax(0, 1fr))`,
                    }}
                  >
                    <div className="pr-2">
                      <p className="text-xs font-bold text-[#2B2824]">{lane.shortLabel}</p>
                      <p className="truncate text-[11px] text-[#6B655B]">{lane.roles}</p>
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
                            <span className="h-px w-full bg-[#CFC6B4]/75" aria-hidden="true" />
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
                          className={`relative flex h-12 flex-col items-center justify-center rounded-xl px-2 text-center cursor-pointer transition-all duration-150 ${
                            isCurrent
                              ? 'tactile-btn-teal scale-[1.03]'
                              : isVisited
                                ? 'tactile-raised-sm border-[#0F5E62]/40 text-[#0F5E62]'
                                : 'tactile-btn-ivory text-[#2B2824]'
                          }`}
                        >
                          <span className="font-mono text-[10px] font-semibold tabular-nums">
                            {step.typicalSla}
                          </span>
                          <span className="line-clamp-1 text-[11px] font-semibold leading-tight">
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
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DFD7C8] bg-[#EAE4D7]/55 px-6 py-3.5 text-xs text-[#676156]">
            <span className="font-semibold text-[#2B2824]">
              Ball-in-Court: <span className="text-[#0F5E62]">{currentStep.actorRole}</span>
            </span>
            <span className="font-mono tabular-nums">
              Standard Citation: {currentStep.standardReference}
            </span>
          </div>
        </section>

        {/* Right Companion Concept & Risk Deck */}
        <aside className="tactile-raised flex flex-col justify-between rounded-2xl p-6 lg:col-span-4 space-y-5">
          <div className="space-y-5">
            <div>
              <span className="inline-block rounded-full bg-[#0F5E62] px-3 py-0.5 font-mono text-[11px] font-semibold text-[#FAF8F2] tabular-nums">
                Step {currentStep.stepNumber} of {workflow.steps.length} · {currentStep.typicalSla}
              </span>
              <h3 className="mt-2.5 text-xl font-bold text-[#2B2824]">{currentStep.title}</h3>
              <p className="mt-1 text-xs font-medium text-[#6B655B]">
                Owner: {currentStep.actorRole}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-[#45413B]">{currentStep.actionSummary}</p>

            <div className="tactile-inset rounded-xl p-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
                Primary Document Artifact
              </p>
              <p className="mt-1 text-sm font-bold text-[#2B2824]">
                {currentStep.documentArtifact}
              </p>
              <p className="mt-1 font-mono text-[11px] text-[#0F5E62]">
                Ref: {currentStep.standardReference}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
                  Required Inputs
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-[#4F4A42]">
                  {currentStep.inputs.map((inp) => (
                    <li key={inp} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F5E62]" />
                      <span>{inp}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#7D7669]">
                  Handoff Outputs
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-[#4F4A42]">
                  {currentStep.outputs.map((out) => (
                    <li key={out} className="flex items-start gap-2">
                      <ArrowRight
                        className="mt-0.5 h-3 w-3 shrink-0 text-[#0F6B54]"
                        aria-hidden="true"
                      />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Deep Teal Risk Trap Banner */}
            <div className="rounded-xl border border-[#0A464A]/30 bg-[#0F5E62] p-4 text-[#FAF8F2] shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-[#F4D092]">
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Common AECO Risk Trap</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#EEF7F7]">
                {currentStep.riskTrap}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#DFD7C8] pt-4">
            <button
              type="button"
              onClick={handleStepBack}
              disabled={stepIndex === 0}
              className="tactile-btn-ivory rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous Step
            </button>
            <button
              type="button"
              onClick={handleStepForward}
              disabled={stepIndex >= workflow.steps.length - 1}
              className="tactile-btn-teal inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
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
