import { SITE_CONFIG } from '../config/siteConfig';
import { WhatsAppIcon } from './WhatsAppIcon';

interface AgeGateModalProps {
  open: boolean;
  onConfirm: () => void;
}

export function AgeGateModal({ open, onConfirm }: AgeGateModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111b21]/80 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-2xl border border-[#d7e8dc] bg-white p-7 text-center shadow-2xl sm:p-8">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf6ee] text-[#0f7a3e]">
          <WhatsAppIcon className="h-7 w-7" />
        </div>
        <p className="mt-4 text-xs font-semibold text-[#0f7a3e]">
          18+ age verification
        </p>
        <h2
          id="age-gate-title"
          className="mt-2 text-2xl font-bold text-[#111b21]"
        >
          {SITE_CONFIG.brandName}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#4a5e53]">
          This website features an adult 18+ WhatsApp social group directory and
          lifestyle profile for European and international visitors. Please
          confirm that you are at least 18 years old before continuing.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[44px] rounded-full bg-[#0f7a3e] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0b6131]"
          >
            I am 18+ — Enter
          </button>
          <a
            href="https://www.google.com"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#b8d8c2] bg-white px-6 text-sm font-semibold text-[#111b21] transition-colors hover:border-[#0f7a3e] hover:text-[#0f7a3e]"
          >
            Leave
          </a>
        </div>

        <p className="mt-5 text-[11px] leading-normal text-[#4a5e53]">
          By entering, you agree to respectful adult community etiquette.
        </p>
      </div>
    </div>
  );
}
