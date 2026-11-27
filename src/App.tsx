/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AECO_ROLES } from './data/aecoRoles';
import { TopBar, PrimarySection } from './components/TopBar';
import { RoleCurriculumView } from './components/RoleCurriculumView';
import { WorkflowSimulator } from './components/WorkflowSimulator';
import { GlossaryView } from './components/GlossaryView';
import { PhaseMatrixView } from './components/PhaseMatrixView';
import { KnowledgeCheckView } from './components/KnowledgeCheckView';
import { HtmlImportModal, ImportedAecoNote } from './components/HtmlImportModal';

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

  const handleSelectRole = (roleId: string | null) => {
    setSelectedRoleId(roleId);
    if (roleId) {
      setLastVisitedRoleId(roleId);
      setActiveSection('roles');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (section: PrimarySection) => {
    setActiveSection(section);
    if (section === 'roles') {
      setSelectedRoleId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWorkflow = (workflowId: string) => {
    setSelectedWorkflowId(workflowId);
    setActiveSection('workflows');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrimaryAction = () => {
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

  const hasStarted =
    Object.values(completedModules).some(Boolean) || Object.keys(quizAnswers).length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F7F5] text-[#181A1B]">
      <TopBar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        hasStarted={hasStarted}
        onPrimaryAction={handlePrimaryAction}
      />

      <main className="mx-auto w-full max-w-[1380px] flex-1 px-6 py-10 lg:px-10">
        {activeSection === 'roles' && (
          <RoleCurriculumView
            selectedRoleId={selectedRoleId}
            onSelectRole={handleSelectRole}
            completedModules={completedModules}
            onToggleModule={handleToggleModule}
            checkedItems={checkedItems}
            onToggleChecklistItem={handleToggleChecklistItem}
            importedNotes={importedNotes}
            onOpenImportModal={() => setIsImportModalOpen(true)}
            onJumpToWorkflows={() => handleNavigate('workflows')}
          />
        )}

        {activeSection === 'workflows' && (
          <WorkflowSimulator initialWorkflowId={selectedWorkflowId} />
        )}

        {activeSection === 'glossary' && (
          <GlossaryView
            onOpenRoleByCode={handleOpenRoleByCode}
            onOpenWorkflow={handleOpenWorkflow}
          />
        )}

        {activeSection === 'matrix' && (
          <PhaseMatrixView onOpenRoleByCode={handleOpenRoleByCode} />
        )}

        {activeSection === 'quiz' && (
          <KnowledgeCheckView
            answers={quizAnswers}
            onSelectAnswer={(scenarioId, optionId) =>
              setQuizAnswers((prev) => ({ ...prev, [scenarioId]: optionId }))
            }
            onResetAnswers={() => setQuizAnswers({})}
            onOpenRole={(roleId) => handleSelectRole(roleId)}
          />
        )}
      </main>

      <footer className="border-t border-[#E3E2DC] bg-[#F7F7F5]">
        <div className="mx-auto flex max-w-[1380px] flex-col items-start justify-between gap-4 px-6 py-6 text-xs text-[#565B61] sm:flex-row sm:items-center lg:px-10">
          <p>
            StudioFrame AECO · Vendor-neutral architecture, engineering, construction &amp;
            operations training curriculum.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('roles')}
              className="cursor-pointer hover:text-[#181A1B]"
            >
              Roles
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('workflows')}
              className="cursor-pointer hover:text-[#181A1B]"
            >
              Workflows
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('glossary')}
              className="cursor-pointer hover:text-[#181A1B]"
            >
              Glossary
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('matrix')}
              className="cursor-pointer hover:text-[#181A1B]"
            >
              Phase Matrix
            </button>
            <button
              type="button"
              onClick={() => setIsImportModalOpen(true)}
              className="cursor-pointer hover:text-[#181A1B]"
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
