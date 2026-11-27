export type PrimarySection = 'roles' | 'workflows' | 'glossary' | 'matrix' | 'quiz';

interface TopBarProps {
  activeSection: PrimarySection;
  onNavigate: (section: PrimarySection) => void;
  hasStarted: boolean;
  onPrimaryAction: () => void;
}

const NAV_ITEMS: { id: PrimarySection; label: string }[] = [
  { id: 'roles', label: 'Roles' },
  { id: 'workflows', label: 'Workflows' },
  { id: 'glossary', label: 'Glossary' },
  { id: 'matrix', label: 'Phase Matrix' },
  { id: 'quiz', label: 'Knowledge Check' },
];

export function TopBar({
  activeSection,
  onNavigate,
  hasStarted,
  onPrimaryAction,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E3E2DC] bg-[#F7F7F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('roles')}
          className="font-display text-lg font-bold tracking-tight text-[#181A1B] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1D4ED8] transition-colors"
        >
          StudioFrame AECO
        </button>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#565B61]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#181A1B] font-semibold'
                    : 'text-[#565B61] hover:text-[#181A1B]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[19px] h-[2px] bg-[#1D4ED8]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="rounded-md bg-[#181A1B] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#1D4ED8]"
          >
            {hasStarted ? 'Resume Training' : 'Start Training'}
          </button>
        </div>
      </div>

      {/* Mobile navigation strip (keeps total mobile header height compact) */}
      <nav
        aria-label="Mobile sections"
        className="flex md:hidden items-center gap-5 overflow-x-auto border-t border-[#E3E2DC] px-6 py-2.5 text-xs font-medium text-[#565B61]"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`whitespace-nowrap shrink-0 pb-0.5 cursor-pointer ${
                isActive
                  ? 'border-b-2 border-[#1D4ED8] font-semibold text-[#181A1B]'
                  : 'text-[#565B61]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
