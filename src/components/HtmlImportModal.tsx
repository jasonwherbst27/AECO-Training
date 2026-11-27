import { useState, ChangeEvent } from 'react';
import { FileUp, X, CheckCircle2, Trash2 } from 'lucide-react';

export interface ImportedAecoNote {
  id: string;
  title: string;
  targetRoleId: string;
  body: string;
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

function parseHtmlDraft(rawHtml: string): {
  extractedTitle: string;
  cleanText: string;
} {
  const parser = new DOMParser();
  const doc = parser.parseFromString(rawHtml, 'text/html');

  doc.querySelectorAll('script, style, noscript').forEach((el) => el.remove());

  const headingEl = doc.querySelector('h1, h2, title');
  let title = headingEl?.textContent?.trim() || 'Imported AECO Training Reference';
  let text = (doc.body?.textContent || rawHtml)
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // Keep imported copy free of em dashes
  title = title.replace(/\s*\u2014\s*/g, ': ');
  text = text.replace(/\s*\u2014\s*/g, ', ');

  return {
    extractedTitle: title.slice(0, 120),
    cleanText: text.slice(0, 12000),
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
  } | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setRawHtml(content);
      setPreview(parseHtmlDraft(content));
    };
    reader.readAsText(file);
  };

  const handleAnalyzePaste = () => {
    if (!rawHtml.trim()) return;
    setPreview(parseHtmlDraft(rawHtml));
  };

  const handleImport = () => {
    if (!preview) return;
    onSaveNote({
      id: `note-${Date.now()}`,
      title: preview.extractedTitle,
      targetRoleId,
      body: preview.cleanText,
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B2824]/55 p-4 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-html-title"
    >
      <div className="tactile-raised flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#DFD7C8] px-6 py-4">
          <div>
            <h2 id="import-html-title" className="text-lg font-bold text-[#2B2824]">
              Import Firm HTML Training Notes
            </h2>
            <p className="mt-0.5 text-xs text-[#676156]">
              Upload or paste an existing HTML document to extract clean text and attach it to any
              AECO role track.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close import modal"
            className="tactile-btn-ivory flex h-9 w-9 items-center justify-center rounded-full text-[#5F5A51] cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="tactile-inset flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#B5ADA0] px-4 py-5 text-center transition-colors hover:border-[#0F5E62]">
              <FileUp className="h-5 w-5 text-[#0F5E62]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#2B2824]">Choose local HTML file</span>
              <span className="text-xs text-[#6B655B]">.html or .htm document</span>
              <input
                type="file"
                accept=".html,.htm,.txt"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>

            <div className="tactile-inset flex flex-col justify-between rounded-xl p-4">
              <label htmlFor="target-role-select" className="text-xs font-semibold text-[#5F5A51]">
                Assign imported notes to role
              </label>
              <select
                id="target-role-select"
                value={targetRoleId}
                onChange={(e) => setTargetRoleId(e.target.value)}
                className="tactile-input mt-2 w-full rounded-xl px-3 py-2 text-sm text-[#2B2824]"
              >
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.code}: {r.title}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-[#6B655B]">
                Saved locally in your browser alongside the role’s modules.
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="paste-html-area" className="block text-xs font-semibold text-[#5F5A51]">
              Or paste raw HTML source directly
            </label>
            <textarea
              id="paste-html-area"
              rows={5}
              value={rawHtml}
              onChange={(e) => setRawHtml(e.target.value)}
              placeholder="Paste your existing HTML markup here..."
              className="tactile-input mt-1.5 w-full rounded-xl p-3 font-mono text-xs text-[#2B2824] placeholder:text-[#867F72]"
            />
            <div className="mt-2.5 flex justify-end">
              <button
                type="button"
                onClick={handleAnalyzePaste}
                disabled={!rawHtml.trim()}
                className="tactile-btn-ivory rounded-full px-4 py-2 text-xs font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-45"
              >
                Extract &amp; Preview Text
              </button>
            </div>
          </div>

          {preview && (
            <div className="tactile-inset rounded-xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D5CDBA] pb-3">
                <div>
                  <p className="text-sm font-bold text-[#2B2824]">{preview.extractedTitle}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[#0F6B54]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ready to attach to role workspace</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleImport}
                  className="tactile-btn-teal rounded-full px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  Save to Role Workspace
                </button>
              </div>
              <pre className="mt-3 max-h-40 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#4F4A42]">
                {preview.cleanText.slice(0, 1400)}
                {preview.cleanText.length > 1400 ? '...' : ''}
              </pre>
            </div>
          )}

          {importedNotes.length > 0 && (
            <div className="border-t border-[#DFD7C8] pt-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#7D7669]">
                Saved Imported References ({importedNotes.length})
              </h3>
              <ul className="tactile-inset mt-2.5 divide-y divide-[#D5CDBA] rounded-xl">
                {importedNotes.map((note) => {
                  const roleName =
                    roles.find((r) => r.id === note.targetRoleId)?.title || note.targetRoleId;
                  return (
                    <li
                      key={note.id}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-[#2B2824]">{note.title}</p>
                        <p className="text-[#6B655B]">
                          {roleName} · {note.importedAt}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteNote(note.id)}
                        aria-label={`Remove ${note.title}`}
                        className="tactile-btn-ivory rounded-full p-1.5 text-[#5F5A51] cursor-pointer hover:text-[#A84434]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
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
