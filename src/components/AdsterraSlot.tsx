import type { AdSlotConfig } from '../config/siteConfig';
import { buildAdsterraSrcDoc, hasAdCode } from '../utils/adsterra';

interface AdsterraSlotProps {
  slot: AdSlotConfig;
  className?: string;
}

export function AdsterraSlot({ slot, className = '' }: AdsterraSlotProps) {
  if (!hasAdCode(slot.code)) return null;

  const frameWidth = slot.responsive ? '100%' : slot.width ? `${slot.width}px` : '100%';

  return (
    <div
      data-testid={slot.id}
      className={`relative z-10 mx-auto w-full px-4 py-3 sm:px-6 ${className}`}
    >
      <div
        className="mx-auto flex items-center justify-center overflow-hidden"
        style={{
          maxWidth: `${slot.maxWidth}px`,
          minHeight: `${slot.height}px`,
        }}
      >
        <iframe
          title={`Advertisement ${slot.id}`}
          srcDoc={buildAdsterraSrcDoc(slot.code)}
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
          loading="lazy"
          scrolling="no"
          className="block border-0"
          style={{
            width: frameWidth,
            maxWidth: '100%',
            height: `${slot.height}px`,
          }}
        />
      </div>
    </div>
  );
}
