import { Direction } from '../types/game';
import { BUS_EVENTS, gameBus } from '../game/eventBus';

interface VirtualControlsProps {
  onAction: () => void;
  onCancel: () => void;
}

export function VirtualControls({ onAction, onCancel }: VirtualControlsProps) {
  const setDir = (dir: Direction | null) => {
    gameBus.emit(BUS_EVENTS.VIRTUAL_DIR, dir);
  };

  const dpadBtn =
    'w-11 h-11 bg-[#2a2744] active:bg-[#4c4678] border-2 border-[#6c6394] text-[#f8f5e6] font-pixel text-xs flex items-center justify-center rounded shadow touch-none select-none';

  return (
    <div className="w-full px-4 py-2 flex items-center justify-between select-none touch-none">
      {/* D-Pad Cruz */}
      <div className="grid grid-cols-3 grid-rows-3 gap-1 w-36 h-36">
        <div />
        <button
          type="button"
          aria-label="Cima"
          className={dpadBtn}
          onPointerDown={(e) => {
            e.preventDefault();
            setDir('up');
          }}
          onPointerUp={() => setDir(null)}
          onPointerLeave={() => setDir(null)}
          onPointerCancel={() => setDir(null)}
        >
          ▲
        </button>
        <div />

        <button
          type="button"
          aria-label="Esquerda"
          className={dpadBtn}
          onPointerDown={(e) => {
            e.preventDefault();
            setDir('left');
          }}
          onPointerUp={() => setDir(null)}
          onPointerLeave={() => setDir(null)}
          onPointerCancel={() => setDir(null)}
        >
          ◀
        </button>
        <div className="w-11 h-11 bg-[#1e1b33] rounded border border-[#453f66]" />
        <button
          type="button"
          aria-label="Direita"
          className={dpadBtn}
          onPointerDown={(e) => {
            e.preventDefault();
            setDir('right');
          }}
          onPointerUp={() => setDir(null)}
          onPointerLeave={() => setDir(null)}
          onPointerCancel={() => setDir(null)}
        >
          ▶
        </button>

        <div />
        <button
          type="button"
          aria-label="Baixo"
          className={dpadBtn}
          onPointerDown={(e) => {
            e.preventDefault();
            setDir('down');
          }}
          onPointerUp={() => setDir(null)}
          onPointerLeave={() => setDir(null)}
          onPointerCancel={() => setDir(null)}
        >
          ▼
        </button>
        <div />
      </div>

      {/* Botões A / B estilo GBA */}
      <div className="flex items-center gap-4 pr-1">
        <div className="flex flex-col items-center gap-1 mt-6">
          <button
            type="button"
            aria-label="Botão B (Menu/Voltar)"
            onPointerDown={(e) => {
              e.preventDefault();
              onCancel();
            }}
            className="w-13 h-13 rounded-full bg-[#9f1239] active:bg-[#e11d48] border-2 border-[#fda4af] text-white font-pixel text-sm shadow-lg touch-none"
          >
            B
          </button>
          <span className="font-pixel text-[8px] text-[#a5a1c2]">MENU</span>
        </div>

        <div className="flex flex-col items-center gap-1 -mt-4">
          <button
            type="button"
            aria-label="Botão A (Interagir)"
            onPointerDown={(e) => {
              e.preventDefault();
              onAction();
            }}
            className="w-14 h-14 rounded-full bg-[#15803d] active:bg-[#22c55e] border-2 border-[#86efac] text-white font-pixel text-sm shadow-lg touch-none"
          >
            A
          </button>
          <span className="font-pixel text-[8px] text-[#a5a1c2]">FALAR</span>
        </div>
      </div>
    </div>
  );
}
