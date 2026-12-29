import { useState } from 'react';
import { Award, BookHeart, RotateCcw, X } from 'lucide-react';
import { ITEMS, MEMORIES, STORY_METADATA } from '../data/story';
import { PixelPortrait } from './PixelPortrait';

interface MemoryAlbumModalProps {
  unlockedMemories: string[];
  collectedItems: string[];
  onClose: () => void;
  onResetGame: () => void;
}

export function MemoryAlbumModal({
  unlockedMemories,
  collectedItems,
  onClose,
  onResetGame,
}: MemoryAlbumModalProps) {
  const [tab, setTab] = useState<'memories' | 'badges'>('memories');
  const [selectedId, setSelectedId] = useState<string>(MEMORIES[0].id);
  const [confirmReset, setConfirmReset] = useState(false);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  const selectedMemory =
    MEMORIES.find((m) => m.id === selectedId) ?? MEMORIES[0];
  const isSelectedUnlocked = unlockedMemories.includes(selectedMemory.id);

  return (
    <div className="fixed inset-0 z-50 bg-[#0e0c18]/85 flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-2xl max-h-[90dvh] gba-box-dark rounded-lg flex flex-col overflow-hidden">
        {/* Cabeçalho estilo Pokédex */}
        <div className="bg-[#be123c] px-3 sm:px-4 py-2.5 flex items-center justify-between border-b-4 border-[#881337]">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-[#38bdf8] border-2 border-white shadow" />
            <h2 className="font-pixel text-xs sm:text-sm text-white">
              ÁLBUM DE MEMÓRIAS
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar Álbum"
            className="p-1 rounded bg-[#881337] hover:bg-[#9f1239] text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Abas */}
        <div className="flex border-b-2 border-[#453f66] bg-[#141222]">
          <button
            type="button"
            onClick={() => setTab('memories')}
            className={`flex-1 py-2 px-3 font-pixel text-[10px] sm:text-xs flex items-center justify-center gap-2 cursor-pointer ${
              tab === 'memories'
                ? 'bg-[#2a2744] text-[#fde047] border-b-2 border-[#fde047]'
                : 'text-[#a5a1c2] hover:text-white'
            }`}
          >
            <BookHeart className="w-4 h-4" />
            MEMÓRIAS ({unlockedMemories.length}/{MEMORIES.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('badges')}
            className={`flex-1 py-2 px-3 font-pixel text-[10px] sm:text-xs flex items-center justify-center gap-2 cursor-pointer ${
              tab === 'badges'
                ? 'bg-[#2a2744] text-[#fde047] border-b-2 border-[#fde047]'
                : 'text-[#a5a1c2] hover:text-white'
            }`}
          >
            <Award className="w-4 h-4" />
            INSÍGNIAS ({collectedItems.length}/{Object.keys(ITEMS).length})
          </button>
        </div>

        {/* Conteúdo */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-3 sm:p-4">
          {tab === 'memories' ? (
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              {/* Lista estilo Pokédex */}
              <div className="sm:col-span-5 space-y-1.5">
                {MEMORIES.map((mem) => {
                  const unlocked = unlockedMemories.includes(mem.id);
                  const active = mem.id === selectedMemory.id;
                  return (
                    <button
                      key={mem.id}
                      type="button"
                      onClick={() => setSelectedId(mem.id)}
                      className={`w-full text-left px-2.5 py-2 rounded border-2 transition cursor-pointer ${
                        active
                          ? 'bg-[#fde68a] text-[#1f2430] border-[#f59e0b]'
                          : 'bg-[#232038] text-[#e2e8f0] border-[#453f66] hover:border-[#818cf8]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-pixel text-[9px] opacity-80">
                          {mem.number} • {mem.chapter}
                        </span>
                        <span>{unlocked ? '♥' : '🔒'}</span>
                      </div>
                      <div className="font-retro text-lg leading-tight truncate mt-0.5">
                        {unlocked ? mem.title : '??? (Memória Bloqueada)'}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Detalhe da Memória */}
              <div className="sm:col-span-7 gba-box rounded p-3 flex flex-col justify-between">
                {isSelectedUnlocked ? (
                  <div className="space-y-2.5">
                    <div className="flex items-start gap-3">
                      {selectedMemory.photoPath &&
                      !failedPhotos[selectedMemory.id] ? (
                        <img
                          src={selectedMemory.photoPath}
                          alt={selectedMemory.title}
                          onError={() =>
                            setFailedPhotos((prev) => ({
                              ...prev,
                              [selectedMemory.id]: true,
                            }))
                          }
                          className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded border-2 border-[#2b2d42] shrink-0"
                        />
                      ) : (
                        <PixelPortrait id={selectedMemory.portrait} size="md" />
                      )}
                      <div>
                        <span className="font-pixel text-[9px] text-[#be123c]">
                          {selectedMemory.number} • {selectedMemory.chapter}
                        </span>
                        <h3 className="font-retro text-2xl font-bold text-[#1f2430] leading-none mt-0.5">
                          {selectedMemory.title}
                        </h3>
                        <p className="font-retro text-base text-[#475569] mt-0.5">
                          📅 {selectedMemory.dateLabel}
                        </p>
                        <p className="font-retro text-base text-[#475569]">
                          📍 {selectedMemory.location}
                        </p>
                      </div>
                    </div>

                    <p className="font-retro text-lg leading-snug text-[#1f2430]">
                      {selectedMemory.summary}
                    </p>

                    <blockquote className="bg-[#ede9d5] border-l-4 border-[#e11d48] px-2.5 py-1.5 font-retro text-lg italic text-[#7c2d12]">
                      {selectedMemory.quote}
                    </blockquote>
                  </div>
                ) : (
                  <div className="py-10 text-center space-y-2 text-[#475569]">
                    <p className="font-pixel text-xs">MEMÓRIA AINDA NÃO DESBLOQUEADA</p>
                    <p className="font-retro text-lg">
                      Continue explorando Bonito, a Praça do São João e a Rota PE
                      (142 km) para registrar este marco no álbum.
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {Object.values(ITEMS).map((item) => {
                const owned = collectedItems.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className={`rounded border-2 p-3 flex items-start gap-3 ${
                      owned
                        ? 'gba-box'
                        : 'bg-[#1a182b] border-[#363056] text-[#64748b]'
                    }`}
                  >
                    <div
                      className="w-10 h-10 rounded flex items-center justify-center shrink-0 font-pixel text-sm border-2"
                      style={{
                        backgroundColor: owned ? item.accentColor : '#27243d',
                        borderColor: owned ? '#1f2430' : '#453f66',
                        color: owned ? '#ffffff' : '#64748b',
                      }}
                    >
                      {owned ? '★' : '?'}
                    </div>
                    <div className="min-w-0">
                      <span className="font-pixel text-[8px] opacity-75 block">
                        {item.badgeLabel} • {item.chapter}
                      </span>
                      <h4 className="font-retro text-xl font-bold leading-tight">
                        {owned ? item.name : 'Insígnia Desconhecida'}
                      </h4>
                      <p className="font-retro text-base leading-snug mt-0.5">
                        {owned
                          ? item.description
                          : 'Conclua este capítulo para conquistar.'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <p className="mt-3 font-retro text-sm text-[#94a3b8] text-center">
            {STORY_METADATA.continuityNote}
          </p>
        </div>

        {/* Rodapé com Reiniciar Jornada */}
        <div className="px-3 sm:px-4 py-2.5 bg-[#141222] border-t-2 border-[#453f66] flex items-center justify-between gap-2">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-[#3f1d2b] hover:bg-[#5b233a] text-[#fda4af] font-pixel text-[9px] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              REINICIAR JORNADA
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="font-retro text-base text-[#fda4af]">
                Apagar progresso?
              </span>
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetGame();
                }}
                className="px-2 py-1 rounded bg-[#e11d48] text-white font-pixel text-[9px] cursor-pointer"
              >
                SIM
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2 py-1 rounded bg-[#334155] text-white font-pixel text-[9px] cursor-pointer"
              >
                NÃO
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded bg-[#2d6cdf] hover:bg-[#3b82f6] text-white font-pixel text-[10px] cursor-pointer"
          >
            VOLTAR AO JOGO
          </button>
        </div>
      </div>
    </div>
  );
}
