import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  imageClassBefore?: string;
  imageClassAfter?: string;
  isIllustrativeSimulation: boolean;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt,
  afterAlt,
  imageClassBefore = '',
  imageClassAfter = '',
  isIllustrativeSimulation,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Controle comparativo de antes e depois"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="relative aspect-[4/3] w-full overflow-hidden select-none touch-pan-y cursor-ew-resize bg-[#1C1C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A77B]"
    >
      {/* Imagem DEPOIS (camada base) */}
      <SafeImage
        src={afterImage}
        alt={afterAlt}
        className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${imageClassAfter}`}
      />

      {/* Imagem ANTES (camada recortada à esquerda do cursor) */}
      <div
        aria-hidden="true"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <SafeImage
          src={beforeImage}
          alt={beforeAlt}
          className={`w-full h-full object-cover ${imageClassBefore}`}
        />
      </div>

      {/* Linha divisória em dourado champagne */}
      <div
        aria-hidden="true"
        style={{ left: `${position}%` }}
        className="absolute inset-y-0 w-[1.5px] -translate-x-1/2 bg-[#E8D8BD] shadow-[0_0_10px_rgba(16,16,16,0.6)] pointer-events-none"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#101010]/90 border border-[#C5A77B] flex items-center justify-center shadow-lg">
          <MoveHorizontal className="w-4 h-4 text-[#E8D8BD]" strokeWidth={1.6} />
        </div>
      </div>

      {/* Rótulos discretos Antes / Depois com scrim para contraste AA */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] uppercase text-[#FFFFFF] bg-[#101010]/70 backdrop-blur-xs"
      >
        Antes
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] uppercase text-[#101010] bg-[#E8D8BD]/90 backdrop-blur-xs"
      >
        Depois
      </span>

      {/* Identificação obrigatória e transparente de simulação ilustrativa */}
      {isIllustrativeSimulation && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101010]/85 via-[#101010]/55 to-transparent pt-6 pb-2.5 px-3">
          <p className="text-[11px] font-normal tracking-[0.04em] text-[#F8F7F4]/95">
            Imagem ilustrativa – simulação
          </p>
        </div>
      )}
    </div>
  );
}
