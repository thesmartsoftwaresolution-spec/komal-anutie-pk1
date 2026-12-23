import { useState, type FormEvent } from 'react';
import { Send, Trash2 } from 'lucide-react';
import type { GuestNote } from '../config/siteConfig';
import { formatShortDate, validateNoteInput } from '../utils/galleryLogic';

interface GuestNotesSectionProps {
  notes: GuestNote[];
  onAddNote: (note: GuestNote) => void;
  onDeleteNote: (noteId: string) => void;
}

export function GuestNotesSection({
  notes,
  onAddNote,
  onDeleteNote,
}: GuestNotesSectionProps) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = validateNoteInput({ name, message });
    if (!result.valid) {
      setError(result.error || 'Please check your note.');
      setSubmitted(false);
      return;
    }

    onAddNote({
      id: `note-${Date.now()}`,
      name: name.trim(),
      message: message.trim(),
      dateLabel: formatShortDate(),
      isUserAdded: true,
    });

    setName('');
    setMessage('');
    setError(null);
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section
      id="notes"
      className="relative z-10 border-t border-[#d7e8dc] bg-[#f4faf6] py-14 lg:py-16"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold text-[#0f7a3e]">Guestbook</p>
          <h2 className="text-balance mt-2 text-2xl font-bold leading-tight tracking-tight text-[#111b21] sm:text-3xl">
            Leave a note or request a group
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4a5e53] sm:text-base">
            Share a kind wish, poetry line, or request a new WhatsApp group
            category.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-6 space-y-4 rounded-2xl border border-[#d7e8dc] bg-white p-6"
            noValidate
          >
            <div>
              <label
                htmlFor="note-name-input"
                className="mb-1.5 block text-sm font-semibold text-[#111b21]"
              >
                Your name
              </label>
              <input
                id="note-name-input"
                type="text"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setError(null);
                }}
                maxLength={40}
                placeholder="e.g. Oliver (London)"
                className="min-h-[44px] w-full rounded-xl border border-[#b8d8c2] bg-[#f4faf6] px-3.5 text-sm text-[#111b21] placeholder:text-[#4a5e53]/65 focus:border-[#0f7a3e] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="note-message-input"
                className="mb-1.5 block text-sm font-semibold text-[#111b21]"
              >
                Your message
              </label>
              <textarea
                id="note-message-input"
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  setError(null);
                }}
                rows={3}
                maxLength={280}
                placeholder="Write a message or suggest a group..."
                className="w-full rounded-xl border border-[#b8d8c2] bg-[#f4faf6] px-3.5 py-2.5 text-sm text-[#111b21] placeholder:text-[#4a5e53]/65 focus:border-[#0f7a3e] focus:bg-white focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm font-semibold text-[#b42318]">
                {error}
              </p>
            )}

            {submitted && (
              <p role="status" className="text-sm font-semibold text-[#0f7a3e]">
                Thank you — your note has been added.
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0f7a3e] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0b6131]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              Post Note
            </button>
          </form>
        </div>

        <div className="lg:col-span-7">
          <h3 className="text-lg font-bold text-[#111b21]">
            Community notes ({notes.length})
          </h3>
          <div
            data-testid="notes-list"
            className="mt-4 divide-y divide-[#d7e8dc] border-y border-[#d7e8dc]"
          >
            {notes.map((note) => (
              <article key={note.id} className="py-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-sm text-[#4a5e53]">
                    <span className="font-bold text-[#111b21]">{note.name}</span> ·{' '}
                    {note.dateLabel}
                  </p>
                  {note.isUserAdded && (
                    <button
                      type="button"
                      onClick={() => onDeleteNote(note.id)}
                      aria-label={`Delete note from ${note.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#4a5e53] transition-colors hover:bg-[#eaf6ee] hover:text-[#0f7a3e]"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-[#111b21]/90">
                  “{note.message}”
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
