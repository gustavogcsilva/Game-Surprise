import { PortraitId } from '../types/game';

interface PixelPortraitProps {
  id: PortraitId;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASS: Record<NonNullable<PixelPortraitProps['size']>, string> = {
  sm: 'w-12 h-12',
  md: 'w-16 h-16 sm:w-20 sm:h-20',
  lg: 'w-24 h-24',
};

export function PixelPortrait({ id, size = 'md' }: PixelPortraitProps) {
  return (
    <div
      className={`${SIZE_CLASS[size]} shrink-0 rounded border-2 border-[#2b2d42] bg-[#1e1b33] flex items-center justify-center overflow-hidden shadow-inner`}
    >
      <svg
        viewBox="0 0 16 16"
        className="w-full h-full"
        shapeRendering="crispEdges"
      >
        {id === 'gustavo' && (
          <>
            <rect width="16" height="16" fill="#2b3a67" />
            {/* Cabelo */}
            <rect x="3" y="2" width="10" height="3" fill="#1e1b2e" />
            <rect x="2" y="3" width="12" height="2" fill="#1e1b2e" />
            {/* Rosto */}
            <rect x="4" y="5" width="8" height="7" fill="#f2c19c" />
            {/* Olhos */}
            <rect x="5" y="7" width="2" height="2" fill="#1a1a2e" />
            <rect x="9" y="7" width="2" height="2" fill="#1a1a2e" />
            {/* Sorriso com aparelho */}
            <rect x="5" y="10" width="6" height="2" fill="#ffffff" />
            <rect x="5" y="10" width="1" height="2" fill="#94a3b8" />
            <rect x="7" y="10" width="2" height="2" fill="#94a3b8" />
            <rect x="10" y="10" width="1" height="2" fill="#94a3b8" />
            {/* Camiseta */}
            <rect x="3" y="12" width="10" height="4" fill="#2d6cdf" />
          </>
        )}

        {id === 'gleica' && (
          <>
            <rect width="16" height="16" fill="#4a2040" />
            {/* Cabelo longo */}
            <rect x="2" y="2" width="12" height="11" fill="#3a1f1d" />
            {/* Rosto */}
            <rect x="4" y="4" width="8" height="7" fill="#f4c5a3" />
            {/* Olhos */}
            <rect x="5" y="6" width="2" height="2" fill="#1a1a2e" />
            <rect x="9" y="6" width="2" height="2" fill="#1a1a2e" />
            {/* Bochechas e sorriso */}
            <rect x="4" y="8" width="1" height="1" fill="#f472b6" />
            <rect x="11" y="8" width="1" height="1" fill="#f472b6" />
            <rect x="6" y="9" width="4" height="1" fill="#be185d" />
            {/* Blusa */}
            <rect x="3" y="11" width="10" height="5" fill="#e85d88" />
          </>
        )}

        {id === 'ricardo' && (
          <>
            <rect width="16" height="16" fill="#1b4332" />
            {/* Boné */}
            <rect x="3" y="2" width="10" height="3" fill="#d90429" />
            <rect x="6" y="4" width="8" height="1" fill="#ef233c" />
            {/* Rosto */}
            <rect x="4" y="5" width="8" height="7" fill="#e7b089" />
            <rect x="5" y="7" width="2" height="2" fill="#1a1a2e" />
            <rect x="9" y="7" width="2" height="2" fill="#1a1a2e" />
            <rect x="6" y="10" width="4" height="1" fill="#7f4f24" />
            <rect x="3" y="12" width="10" height="4" fill="#2b9348" />
          </>
        )}

        {id === 'vo' && (
          <>
            <rect width="16" height="16" fill="#3c2a4d" />
            {/* Coque e cabelo grisalho */}
            <rect x="5" y="1" width="6" height="2" fill="#d9dce3" />
            <rect x="3" y="3" width="10" height="3" fill="#d9dce3" />
            <rect x="4" y="5" width="8" height="7" fill="#f0bfa0" />
            {/* Óculos */}
            <rect x="4" y="6" width="3" height="3" fill="#e2e8f0" />
            <rect x="9" y="6" width="3" height="3" fill="#e2e8f0" />
            <rect x="5" y="7" width="1" height="1" fill="#1a1a2e" />
            <rect x="10" y="7" width="1" height="1" fill="#1a1a2e" />
            <rect x="7" y="7" width="2" height="1" fill="#475569" />
            <rect x="6" y="10" width="4" height="1" fill="#9d4edd" />
            <rect x="3" y="12" width="10" height="4" fill="#9b5de5" />
          </>
        )}

        {id === 'distancia' && (
          <>
            <rect width="16" height="16" fill="#111827" />
            {/* Nuvem sombria / sinal fraco */}
            <rect x="3" y="4" width="10" height="6" fill="#4b5563" />
            <rect x="2" y="6" width="12" height="5" fill="#374151" />
            <rect x="5" y="7" width="2" height="2" fill="#ef4444" />
            <rect x="9" y="7" width="2" height="2" fill="#ef4444" />
            <rect x="6" y="11" width="4" height="2" fill="#f59e0b" />
          </>
        )}

        {(id === 'narrator' || id === 'zeze') && (
          <>
            <rect width="16" height="16" fill="#1e1b33" />
            {/* Coração / Estrela retrô */}
            <rect x="3" y="4" width="4" height="3" fill="#f43f5e" />
            <rect x="9" y="4" width="4" height="3" fill="#f43f5e" />
            <rect x="2" y="5" width="12" height="4" fill="#f43f5e" />
            <rect x="4" y="9" width="8" height="2" fill="#f43f5e" />
            <rect x="6" y="11" width="4" height="2" fill="#f43f5e" />
            <rect x="7" y="13" width="2" height="1" fill="#f43f5e" />
            <rect x="4" y="5" width="2" height="2" fill="#fda4af" />
          </>
        )}
      </svg>
    </div>
  );
}
