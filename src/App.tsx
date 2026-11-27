/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AECO_ROLES, AecoPhaseCode } from './data/aecoRoles';
import { GlossaryCategory } from './data/aecoGlossary';
import { RACI_MATRIX_ROWS } from './data/aecoWorkflows';
import { TopBar, PrimarySection } from './components/TopBar';
import { RoleCurriculumView } from './components/RoleCurriculumView';
import { WorkflowSimulator } from './components/WorkflowSimulator';
import { GlossaryView, GlossaryViewState } from './components/GlossaryView';
import { PhaseMatrixView } from './components/PhaseMatrixView';
import { KnowledgeCheckView } from './components/KnowledgeCheckView';
import { HtmlImportModal, ImportedAecoNote } from './components/HtmlImportModal';

export interface NavSnapshot {
  section: PrimarySection;
  roleId: string | null;
  workflowId: string | null;
  label: string;
}

const SECTION_LABELS: Record<PrimarySection, string> = {
  roles: 'AECO Roles',
  workflows: 'Workflows',
  glossary: 'Glossary',
  matrix: 'Phase Matrix',
  quiz: 'Knowledge Check',
};

const STORAGE_KEYS = {
  completedModules: 'studioframe_aeco_completed_modules_v1',
  checkedItems: 'studioframe_aeco_checked_items_v1',
  quizAnswers: 'studioframe_aeco_quiz_answers_v1',
  importedNotes: 'studioframe_aeco_imported_notes_v1',
  lastRoleId: 'studioframe_aeco_last_role_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<PrimarySection>('roles');
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null);
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string | null>(null);
  const [navHistory, setNavHistory] = useState<NavSnapshot[]>([]);
  const [lastVisitedRoleId, setLastVisitedRoleId] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.lastRoleId, 'project-manager')
  );
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>(() =>
    readStorage<Record<string, boolean>>(STORAGE_KEYS.completedModules, {})
  );
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(() =>
    readStorage<Record<string, boolean>>(STORAGE_KEYS.checkedItems, {})
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>(() =>
    readStorage<Record<string, string>>(STORAGE_KEYS.quizAnswers, {})
  );
  const [importedNotes, setImportedNotes] = useState<ImportedAecoNote[]>(() =>
    readStorage<ImportedAecoNote[]>(STORAGE_KEYS.importedNotes, [])
  );
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  // Preserved view states so jumping out to a Role or Workflow and clicking Back restores exact filters
  const [glossaryState, setGlossaryState] = useState<GlossaryViewState>({
    activeCategory: 'all' as 'all' | GlossaryCategory,
    phaseFilter: 'ALL' as 'ALL' | AecoPhaseCode,
    searchQuery: '',
    showAllNotes: false,
    showSheetDecoder: true,
    selectedPrefix: 'A',
  });
  const [matrixPhaseFilter, setMatrixPhaseFilter] = useState<'ALL' | AecoPhaseCode>('ALL');
  const [matrixSelectedRowId, setMatrixSelectedRowId] = useState<string>(RACI_MATRIX_ROWS[0].id);
  const [quizRoleFilter, setQuizRoleFilter] = useState<string>('all');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.completedModules, JSON.stringify(completedModules));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedModules]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.checkedItems, JSON.stringify(checkedItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.quizAnswers, JSON.stringify(quizAnswers));
    } catch {
      // Ignore storage quota errors
    }
  }, [quizAnswers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.importedNotes, JSON.stringify(importedNotes));
    } catch {
      // Ignore storage quota errors
    }
  }, [importedNotes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.lastRoleId, JSON.stringify(lastVisitedRoleId));
    } catch {
      // Ignore storage quota errors
    }
  }, [lastVisitedRoleId]);

  const buildCurrentSnapshot = (): NavSnapshot => {
    const activeRole = selectedRoleId
      ? AECO_ROLES.find((r) => r.id === selectedRoleId)
      : null;
    const label =
      activeSection === 'roles' && activeRole
        ? activeRole.title
        : SECTION_LABELS[activeSection];
    return {
      section: activeSection,
      roleId: selectedRoleId,
      workflowId: selectedWorkflowId,
      label,
    };
  };

  const pushCurrentHistory = () => {
    const snap = buildCurrentSnapshot();
    setNavHistory((prev) => [...prev.slice(-14), snap]);
    try {
      window.history.pushState({ studioframeBack: true }, '');
    } catch {
      // Ignore history restrictions in sandboxed frames
    }
  };

  const handleGoBack = () => {
    setNavHistory((prev) => {
      if (prev.length === 0) return prev;
      const target = prev[prev.length - 1];
      setActiveSection(target.section);
      setSelectedRoleId(target.roleId);
      setSelectedWorkflowId(target.workflowId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return prev.slice(0, -1);
    });
  };

  useEffect(() => {
    const onPopState = () => {
      setNavHistory((prev) => {
        if (prev.length === 0) return prev;
        const target = prev[prev.length - 1];
        setActiveSection(target.section);
        setSelectedRoleId(target.roleId);
        setSelectedWorkflowId(target.workflowId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return prev.slice(0, -1);
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleSelectRole = (roleId: string | null, preserveOrigin = false) => {
    if (roleId && activeSection !== 'roles') {
      pushCurrentHistory();
    } else if (!roleId && !preserveOrigin) {
      setNavHistory([]);
    }
    setSelectedRoleId(roleId);
    if (roleId) {
      setLastVisitedRoleId(roleId);
      setActiveSection('roles');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (section: PrimarySection) => {
    setNavHistory([]);
    setActiveSection(section);
    if (section === 'roles') {
      setSelectedRoleId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWorkflow = (workflowId?: string) => {
    if (activeSection !== 'workflows') {
      pushCurrentHistory();
    }
    if (workflowId) {
      setSelectedWorkflowId(workflowId);
    }
    setActiveSection('workflows');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrimaryAction = () => {
    if (activeSection !== 'roles') {
      pushCurrentHistory();
    }
    setActiveSection('roles');
    setSelectedRoleId(lastVisitedRoleId || 'project-manager');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleModule = (moduleId: string) => {
    setCompletedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  const handleToggleChecklistItem = (itemKey: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [itemKey]: !prev[itemKey],
    }));
  };

  const handleOpenRoleByCode = (roleCode: string) => {
    const normalized = roleCode === 'CX' ? 'CxA/FM' : roleCode;
    const match = AECO_ROLES.find(
      (r) => r.code.toLowerCase() === normalized.toLowerCase()
    );
    if (match) {
      handleSelectRole(match.id);
    }
  };

  const backTarget = navHistory.length > 0 ? navHistory[navHistory.length - 1] : null;
  const hasStarted =
    Object.values(completedModules).some(Boolean) || Object.keys(quizAnswers).length > 0;

  return (
    <div className="tactile-canvas flex min-h-screen flex-col selection:bg-[#136B70]/20 selection:text-[#0C5357]">
      <TopBar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        hasStarted={hasStarted}
        onPrimaryAction={handlePrimaryAction}
      />

      <main className="mx-auto w-full max-w-[1380px] flex-1 px-5 py-9 lg:px-10">
        {activeSection === 'roles' && (
          <RoleCurriculumView
            selectedRoleId={selectedRoleId}
            onSelectRole={(roleId) => handleSelectRole(roleId)}
            backTargetLabel={
              backTarget && backTarget.section !== 'roles' ? backTarget.label : null
            }
            onGoBack={handleGoBack}
            completedModules={completedModules}
            onToggleModule={handleToggleModule}
            checkedItems={checkedItems}
            onToggleChecklistItem={handleToggleChecklistItem}
            importedNotes={importedNotes}
            onOpenImportModal={() => setIsImportModalOpen(true)}
            onJumpToWorkflows={() => handleOpenWorkflow()}
          />
        )}

        {activeSection === 'workflows' && (
          <WorkflowSimulator
            initialWorkflowId={selectedWorkflowId}
            backTargetLabel={backTarget ? backTarget.label : null}
            onGoBack={handleGoBack}
          />
        )}

        {activeSection === 'glossary' && (
          <GlossaryView
            state={glossaryState}
            onChangeState={setGlossaryState}
            onOpenRoleByCode={handleOpenRoleByCode}
            onOpenWorkflow={(workflowId) => handleOpenWorkflow(workflowId)}
          />
        )}

        {activeSection === 'matrix' && (
          <PhaseMatrixView
            phaseFilter={matrixPhaseFilter}
            onChangePhaseFilter={setMatrixPhaseFilter}
            selectedRowId={matrixSelectedRowId}
            onSelectRowId={setMatrixSelectedRowId}
            onOpenRoleByCode={handleOpenRoleByCode}
          />
        )}

        {activeSection === 'quiz' && (
          <KnowledgeCheckView
            roleFilter={quizRoleFilter}
            onChangeRoleFilter={setQuizRoleFilter}
            answers={quizAnswers}
            onSelectAnswer={(scenarioId, optionId) =>
              setQuizAnswers((prev) => ({ ...prev, [scenarioId]: optionId }))
            }
            onResetAnswers={() => setQuizAnswers({})}
            onOpenRole={(roleId) => handleSelectRole(roleId)}
          />
        )}
      </main>

      <footer className="border-t border-[#D8D0C0] bg-[#ECE7DC]/90">
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-4 px-5 py-6 text-xs text-[#676156] sm:flex-row sm:items-center lg:px-10">
          <p>
            StudioFrame AECO · U.S. Architecture, engineering, construction &amp; operations training
            curriculum.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('roles')}
              className="cursor-pointer transition-colors hover:text-[#0F5E62]"
            >
              Roles
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('workflows')}
              className="cursor-pointer transition-colors hover:text-[#0F5E62]"
            >
              Workflows
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('glossary')}
              className="cursor-pointer transition-colors hover:text-[#0F5E62]"
            >
              Glossary
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('matrix')}
              className="cursor-pointer transition-colors hover:text-[#0F5E62]"
            >
              Phase Matrix
            </button>
            <button
              type="button"
              onClick={() => setIsImportModalOpen(true)}
              className="cursor-pointer transition-colors hover:text-[#0F5E62]"
            >
              Import HTML Draft
            </button>
          </div>
        </div>
      </footer>

      <HtmlImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        roles={AECO_ROLES.map((r) => ({ id: r.id, title: r.title, code: r.code }))}
        importedNotes={importedNotes}
        onSaveNote={(note) => setImportedNotes((prev) => [note, ...prev])}
        onDeleteNote={(id) => setImportedNotes((prev) => prev.filter((n) => n.id !== id))}
      />
    </div>
  );
}
