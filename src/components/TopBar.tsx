import { Building2 } from 'lucide-react';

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
    <header className="sticky top-0 z-30 border-b border-[#D8D0C0]/85 bg-[#ECE7DC]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-6 px-6 lg:px-10">
        {/* Zone 1: Tactile Icon Well + Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('roles')}
          className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer text-left"
        >
          <span className="tactile-inset flex h-9 w-9 items-center justify-center rounded-xl text-[#0F5E62] transition-colors group-hover:text-[#0B4A4E]">
            <Building2 className="h-4.5 w-4.5" strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#2B2824] transition-colors group-hover:text-[#0F5E62]">
            StudioFrame AECO
          </span>
        </button>

        {/* Zone 2: Clean single-line underline navigation tabs */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#676156]"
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
                    ? 'text-[#0E5A5E] font-semibold'
                    : 'text-[#676156] hover:text-[#2B2824]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[20px] h-[2.5px] rounded-full bg-[#0F5E62]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Sculpted Deep Teal Primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="tactile-btn-teal rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            {hasStarted ? 'Resume Training' : 'Start Training'}
          </button>
        </div>
      </div>

      {/* Mobile navigation strip */}
      <nav
        aria-label="Mobile sections"
        className="flex md:hidden items-center gap-5 overflow-x-auto border-t border-[#D8D0C0]/80 px-6 py-2.5 text-xs font-medium text-[#676156]"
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
                  ? 'border-b-2 border-[#0F5E62] font-semibold text-[#0E5A5E]'
                  : 'text-[#676156]'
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
