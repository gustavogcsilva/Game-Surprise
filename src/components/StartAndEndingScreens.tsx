import { BookHeart, Play, RotateCcw, Sparkles } from 'lucide-react';
import { ITEMS, MEMORIES, STORY_METADATA } from '../data/story';
import { PixelPortrait } from './PixelPortrait';

interface StartScreenProps {
  hasProgress: boolean;
  onStartOrContinue: () => void;
  onReset: () => void;
}

export function StartScreen({
  hasProgress,
  onStartOrContinue,
  onReset,
}: StartScreenProps) {
  return (
    <div className="fixed inset-0 z-40 bg-gradient-to-b from-[#17122b] via-[#261a3d] to-[#120e1f] flex items-center justify-center p-4">
      <div className="w-full max-w-lg gba-box-dark rounded-xl p-5 sm:p-7 text-center space-y-5">
        <div className="inline-block px-3 py-1 rounded-full bg-[#be123c] text-white font-pixel text-[9px] tracking-wider">
          EDIÇÃO RETRÔ GBA • HOMENAGEM ROMÂNTICA
        </div>

        <div className="space-y-1">
          <h1 className="font-pixel text-lg sm:text-2xl text-[#fde047] leading-relaxed drop-shadow">
            {STORY_METADATA.gameTitle}
          </h1>
          <p className="font-retro text-xl sm:text-2xl text-[#fda4af]">
            {STORY_METADATA.subtitle}
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 py-2">
          <div className="flex flex-col items-center gap-1">
            <PixelPortrait id="gustavo" size="lg" />
            <span className="font-pixel text-[9px] text-[#93c5fd]">
              GUSTAVO (17)
            </span>
          </div>
          <div className="font-pixel text-xl text-[#f43f5e] animate-pulse">
            ♥
          </div>
          <div className="flex flex-col items-center gap-1">
            <PixelPortrait id="gleica" size="lg" />
            <span className="font-pixel text-[9px] text-[#f9a8d4]">
              GLEICA
            </span>
          </div>
        </div>

        <p className="font-retro text-lg text-[#cbd5e1] leading-snug">
          Reviva a nossa história desde o primeiro olhar em Bonito (PE),
          passando pelo São João de 23 de junho, os 142 km de saudade até o
          nosso noivado.
        </p>

        <div className="flex flex-col gap-2.5 pt-1">
          <button
            type="button"
            onClick={onStartOrContinue}
            className="w-full py-3 px-4 rounded bg-[#16a34a] hover:bg-[#22c55e] active:translate-y-0.5 text-white font-pixel text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer"
          >
            <Play className="w-4 h-4" />
            {hasProgress ? 'CONTINUAR JORNADA' : 'INICIAR JORNADA'}
          </button>

          {hasProgress && (
            <button
              type="button"
              onClick={onReset}
              className="w-full py-2 px-4 rounded bg-[#2a2744] hover:bg-[#3b365e] text-[#cbd5e1] font-pixel text-[10px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              COMEÇAR DO ZERO
            </button>
          )}
        </div>

        <div className="text-xs font-retro text-[#94a3b8] border-t border-[#363056] pt-3">
          PC: Setas ou WASD para andar • Enter/Espaço para interagir • Esc para
          Álbum
          <br />
          Celular: Use o D-Pad e os botões A/B na tela
        </div>
      </div>
    </div>
  );
}

interface EndingScreenProps {
  unlockedMemories: string[];
  collectedItems: string[];
  onOpenAlbum: () => void;
  onKeepExploring: () => void;
  onReset: () => void;
}

export function EndingScreen({
  unlockedMemories,
  collectedItems,
  onOpenAlbum,
  onKeepExploring,
  onReset,
}: EndingScreenProps) {
  return (
    <div className="fixed inset-0 z-50 bg-[#0e0c18]/92 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="w-full max-w-xl gba-box-dark rounded-xl p-5 sm:p-6 text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#db2777] text-white font-pixel text-[9px]">
          <Sparkles className="w-3.5 h-3.5" />
          PARTE 1 CONCLUÍDA
        </div>

        <h2 className="font-pixel text-base sm:text-xl text-[#fde047] leading-relaxed">
          UM NOVO CAPÍTULO COMEÇA!
        </h2>

        <div className="flex justify-center items-center gap-3">
          <PixelPortrait id="gustavo" size="md" />
          <span className="font-pixel text-lg text-[#fb7185]">💍</span>
          <PixelPortrait id="gleica" size="md" />
        </div>

        <div className="gba-box rounded p-3 text-left space-y-2">
          <p className="font-retro text-lg sm:text-xl text-[#1f2430] leading-snug">
            De um olhar perdido no show de Zezé de Camargo &amp; Luciano em
            Bonito até vencer os 142 km entre Recife e Bonito com ligações, SMS e
            Orkut... E finalmente o nosso <strong>Noivado</strong>!
          </p>
          <div className="flex flex-wrap gap-2 pt-1 font-pixel text-[9px] text-[#475569]">
            <span className="px-2 py-1 rounded bg-[#e2e8f0]">
              MEMÓRIAS: {unlockedMemories.length}/{MEMORIES.length}
            </span>
            <span className="px-2 py-1 rounded bg-[#e2e8f0]">
              INSÍGNIAS: {collectedItems.length}/{Object.keys(ITEMS).length}
            </span>
          </div>
        </div>

        <div className="py-2 px-3 rounded border-2 border-dashed border-[#f472b6] bg-[#2a1830]">
          <p className="font-pixel text-xs text-[#f9a8d4]">
            EM BREVE: PARTE 2
          </p>
          <p className="font-retro text-lg text-[#fbcfe8] mt-0.5">
            A Chave da Parte 2 já está no seu inventário. A continuação da nossa
            história vem aí!
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 pt-1">
          <button
            type="button"
            onClick={onOpenAlbum}
            className="flex-1 py-2.5 px-3 rounded bg-[#be123c] hover:bg-[#e11d48] text-white font-pixel text-[10px] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <BookHeart className="w-4 h-4" />
            VER ÁLBUM
          </button>
          <button
            type="button"
            onClick={onKeepExploring}
            className="flex-1 py-2.5 px-3 rounded bg-[#2d6cdf] hover:bg-[#3b82f6] text-white font-pixel text-[10px] cursor-pointer"
          >
            EXPLORAR MAPA
          </button>
          <button
            type="button"
            onClick={onReset}
            className="py-2.5 px-3 rounded bg-[#334155] hover:bg-[#475569] text-white font-pixel text-[10px] cursor-pointer"
          >
            REINICIAR
          </button>
        </div>
      </div>
    </div>
  );
}
