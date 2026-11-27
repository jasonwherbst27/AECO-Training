import { useState, ChangeEvent } from 'react';
import { FileUp, X, CheckCircle2, Trash2 } from 'lucide-react';

export interface ImportedAecoNote {
  id: string;
  title: string;
  targetRoleId: string;
  body: string;
  strippedCount: number;
  importedAt: string;
}

interface HtmlImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  roles: { id: string; title: string; code: string }[];
  importedNotes: ImportedAecoNote[];
  onSaveNote: (note: ImportedAecoNote) => void;
  onDeleteNote: (id: string) => void;
}

const VENDOR_PATTERNS: [RegExp, string][] = [
  [/\bNewforma\s+Project\s+Center\b/gi, 'Project Information Management (PIM) / CDE'],
  [/\bNewforma\s+Konekt\b/gi, 'Common Data Environment (CDE)'],
  [/\bNewforma\s+Info\s+Exchange\b/gi, 'File Transfer / CDE Portal'],
  [/\bInfo\s+Exchange\b/gi, 'CDE Exchange Portal'],
  [/\bProject\s+Center\b/gi, 'Project Information System'],
  [/\bNewforma['’]s\b/gi, 'the project system’s'],
  [/\bNewforma\b/gi, 'AECO Project Delivery'],
];

function sanitizeVendorHtml(rawHtml: string): {
  extractedTitle: string;
  cleanText: string;
  strippedCount: number;
} {
  const parser = new DOMParser();
  const doc = parser.parseFromString(rawHtml, 'text/html');

  // Remove script and style elements
  doc.querySelectorAll('script, style, noscript').forEach((el) => el.remove());

  const headingEl = doc.querySelector('h1, h2, title');
  let title = headingEl?.textContent?.trim() || 'Imported AECO Training Reference';
  let text = (doc.body?.textContent || rawHtml)
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  let strippedCount = 0;
  for (const [pattern, replacement] of VENDOR_PATTERNS) {
    const titleMatches = title.match(pattern);
    if (titleMatches) {
      strippedCount += titleMatches.length;
      title = title.replace(pattern, replacement);
    }
    const bodyMatches = text.match(pattern);
    if (bodyMatches) {
      strippedCount += bodyMatches.length;
      text = text.replace(pattern, replacement);
    }
  }

  // Enforce strict no-em-dash rule on imported content
  title = title.replace(/\s*\u2014\s*/g, ': ');
  text = text.replace(/\s*\u2014\s*/g, ', ');

  return {
    extractedTitle: title.slice(0, 120),
    cleanText: text.slice(0, 12000),
    strippedCount,
  };
}

export function HtmlImportModal({
  isOpen,
  onClose,
  roles,
  importedNotes,
  onSaveNote,
  onDeleteNote,
}: HtmlImportModalProps) {
  const [rawHtml, setRawHtml] = useState('');
  const [targetRoleId, setTargetRoleId] = useState('project-manager');
  const [preview, setPreview] = useState<{
    extractedTitle: string;
    cleanText: string;
    strippedCount: number;
  } | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setRawHtml(content);
      setPreview(sanitizeVendorHtml(content));
    };
    reader.readAsText(file);
  };

  const handleAnalyzePaste = () => {
    if (!rawHtml.trim()) return;
    setPreview(sanitizeVendorHtml(rawHtml));
  };

  const handleImport = () => {
    if (!preview) return;
    onSaveNote({
      id: `note-${Date.now()}`,
      title: preview.extractedTitle,
      targetRoleId,
      body: preview.cleanText,
      strippedCount: preview.strippedCount,
      importedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    });
    setRawHtml('');
    setPreview(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181A1B]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-html-title"
    >
      <div className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-[#E3E2DC] bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#E3E2DC] px-6 py-4">
          <div>
            <h2 id="import-html-title" className="text-lg font-semibold text-[#181A1B]">
              Import &amp; Sanitize Existing HTML Training Notes
            </h2>
            <p className="mt-0.5 text-xs text-[#565B61]">
              Upload or paste your existing PM/CA HTML file to strip vendor references and attach clean AECO notes to any role.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close import modal"
            className="rounded-md p-2 text-[#565B61] cursor-pointer hover:bg-[#F0EFEA] hover:text-[#181A1B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-[#C9C7BE] bg-[#F7F7F5] px-4 py-5 text-center transition-colors hover:border-[#1D4ED8] hover:bg-white">
              <FileUp className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
              <span className="text-sm font-medium text-[#181A1B]">Choose local HTML file</span>
              <span className="text-xs text-[#565B61]">.html or .htm document</span>
              <input
                type="file"
                accept=".html,.htm,.txt"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>

            <div className="flex flex-col justify-between rounded-md border border-[#E3E2DC] bg-[#F7F7F5] p-4">
              <label htmlFor="target-role-select" className="text-xs font-medium text-[#565B61]">
                Assign imported content to role
              </label>
              <select
                id="target-role-select"
                value={targetRoleId}
                onChange={(e) => setTargetRoleId(e.target.value)}
                className="mt-2 w-full rounded-md border border-[#D4D3CC] bg-white px-3 py-2 text-sm text-[#181A1B]"
              >
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.code}: {r.title}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-[#565B61]">
                Automatically neutralizes vendor product terms into standard AECO / CDE language.
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="paste-html-area" className="block text-xs font-medium text-[#565B61]">
              Or paste raw HTML source directly
            </label>
            <textarea
              id="paste-html-area"
              rows={5}
              value={rawHtml}
              onChange={(e) => setRawHtml(e.target.value)}
              placeholder="Paste your existing HTML markup here..."
              className="mt-1.5 w-full rounded-md border border-[#D4D3CC] bg-white p-3 font-mono text-xs text-[#181A1B] placeholder:text-[#8A8F94]"
            />
            <div className="mt-2 flex justify-end">
              <button
                type="button"
                onClick={handleAnalyzePaste}
                disabled={!rawHtml.trim()}
                className="rounded-md border border-[#D4D3CC] bg-white px-4 py-2 text-xs font-medium text-[#181A1B] cursor-pointer transition-colors hover:bg-[#F0EFEA] disabled:cursor-not-allowed disabled:opacity-45"
              >
                Strip Vendor References &amp; Preview
              </button>
            </div>
          </div>

          {preview && (
            <div className="rounded-md border border-[#E3E2DC] bg-[#F7F7F5] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3E2DC] pb-3">
                <div>
                  <p className="text-sm font-semibold text-[#181A1B]">{preview.extractedTitle}</p>
                  <p className="mt-0.5 text-xs text-[#047857] flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="tabular-nums">
                      {preview.strippedCount} vendor reference{preview.strippedCount === 1 ? '' : 's'} neutralized into standard AECO language
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleImport}
                  className="rounded-md bg-[#1D4ED8] px-4 py-2 text-xs font-medium text-white cursor-pointer hover:bg-[#1E40AF]"
                >
                  Save to Role Workspace
                </button>
              </div>
              <pre className="mt-3 max-h-40 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#565B61]">
                {preview.cleanText.slice(0, 1400)}
                {preview.cleanText.length > 1400 ? '...' : ''}
              </pre>
            </div>
          )}

          {importedNotes.length > 0 && (
            <div className="border-t border-[#E3E2DC] pt-4">
              <h3 className="text-xs font-semibold text-[#181A1B]">
                Saved Imported References ({importedNotes.length})
              </h3>
              <ul className="mt-2.5 divide-y divide-[#E3E2DC] rounded-md border border-[#E3E2DC]">
                {importedNotes.map((note) => {
                  const roleName =
                    roles.find((r) => r.id === note.targetRoleId)?.title || note.targetRoleId;
                  return (
                    <li
                      key={note.id}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium text-[#181A1B]">{note.title}</p>
                        <p className="text-[#565B61]">
                          {roleName} · {note.importedAt} · {note.strippedCount} vendor terms cleaned
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteNote(note.id)}
                        aria-label={`Remove ${note.title}`}
                        className="rounded p-1.5 text-[#565B61] cursor-pointer hover:bg-[#F0EFEA] hover:text-[#B91C1C]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
