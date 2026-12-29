import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookHeart,
  Compass,
  MapPin,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  BATTLES,
  DIALOGUES,
  ITEMS,
  MAP_METADATA,
  MEMORIES,
} from './data/story';
import {
  BUS_EVENTS,
  gameBus,
  PlayerMovedPayload,
} from './game/eventBus';
import { prologueAudio } from './game/audio/prologueAudio';
import { PhaserGame } from './game/PhaserGame';
import { clearSave, loadSave, persistSave } from './game/saveSystem';
import {
  ActiveBattleState,
  ActiveDialogueState,
  BattleAction,
  DialogueChoice,
  DialogueNode,
  SaveData,
  ToastNotification,
} from './types/game';
import { DialogBox } from './components/DialogBox';
import { BattleModal } from './components/BattleModal';
import { MemoryAlbumModal } from './components/MemoryAlbumModal';
import { VirtualControls } from './components/VirtualControls';
import {
  EndingScreen,
  StartScreen,
} from './components/StartAndEndingScreens';

export function App() {
  const [save, setSave] = useState<SaveData>(() => loadSave());
  const [showStart, setShowStart] = useState<boolean>(true);
  const [showEnding, setShowEnding] = useState<boolean>(false);
  const [albumOpen, setAlbumOpen] = useState<boolean>(false);
  const [dialogue, setDialogue] = useState<ActiveDialogueState | null>(null);
  const [dialogExitSignal, setDialogExitSignal] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(() => prologueAudio.getMuted());
  const [battle, setBattle] = useState<ActiveBattleState | null>(null);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  const pushToast = useCallback(
    (title: string, subtitle: string, kind: ToastNotification['kind']) => {
      const id = `${Date.now()}_${Math.random()}`;
      setToasts((prev) => [...prev, { id, title, subtitle, kind }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const updateSave = useCallback((updater: (prev: SaveData) => SaveData) => {
    setSave((prev) => {
      const next = updater(prev);
      persistSave(next);
      return next;
    });
  }, []);

  const applyStoryEffects = useCallback(
    (effects: {
      setFlag?: string;
      giveItemId?: string;
      unlockMemoryId?: string;
      triggerBattleId?: string;
      teleportTo?: { mapId: SaveData['currentMap']; x: number; y: number };
      triggerEnding?: boolean;
    }) => {
      let updatedFlags: Record<string, boolean> | null = null;

      if (
        effects.setFlag ||
        effects.giveItemId ||
        effects.unlockMemoryId ||
        effects.triggerEnding
      ) {
        updateSave((prev) => {
          const flags = { ...prev.flags };
          if (effects.setFlag) {
            flags[effects.setFlag] = true;
          }
          updatedFlags = flags;

          const items = [...prev.items];
          if (effects.giveItemId && !items.includes(effects.giveItemId)) {
            items.push(effects.giveItemId);
            const itemDef = ITEMS[effects.giveItemId];
            if (itemDef) {
              pushToast('Nova Insígnia!', itemDef.name, 'item');
            }
          }

          const unlockedMemories = [...prev.unlockedMemories];
          if (
            effects.unlockMemoryId &&
            !unlockedMemories.includes(effects.unlockMemoryId)
          ) {
            unlockedMemories.push(effects.unlockMemoryId);
            const memDef = MEMORIES.find(
              (m) => m.id === effects.unlockMemoryId
            );
            if (memDef) {
              pushToast('Memória Desbloqueada!', memDef.title, 'memory');
            }
          }

          return {
            ...prev,
            flags,
            items,
            unlockedMemories,
            completedEnding: prev.completedEnding || Boolean(effects.triggerEnding),
          };
        });
      }

      if (updatedFlags) {
        gameBus.emit(BUS_EVENTS.REFRESH_ENTITIES, updatedFlags);
      }

      if (effects.teleportTo) {
        gameBus.emit(BUS_EVENTS.TELEPORT, effects.teleportTo);
      }

      if (effects.triggerBattleId) {
        const cfg = BATTLES[effects.triggerBattleId];
        if (cfg) {
          setBattle({
            config: cfg,
            playerHp: cfg.playerMaxHp,
            enemyHp: cfg.enemyMaxHp,
            phase: 'intro',
            logText: cfg.introText,
            victoryLineIndex: 0,
          });
        }
      }

      if (effects.triggerEnding) {
        setShowEnding(true);
      }
    },
    [pushToast, updateSave]
  );

  // Trava o Phaser sempre que houver modal, diálogo, batalha ou tela inicial
  useEffect(() => {
    const locked = Boolean(
      showStart || showEnding || albumOpen || dialogue || battle
    );
    gameBus.emit(BUS_EVENTS.SET_LOCKED, locked);
  }, [showStart, showEnding, albumOpen, dialogue, battle]);

  // Esc / Backspace no PC para abrir/fechar Álbum de Memórias; M para Mute
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'm' || e.key === 'M') {
        setIsMuted(prologueAudio.toggleMute());
        return;
      }
      if (e.key === 'Escape' || e.key === 'Backspace') {
        if (showStart || battle || dialogue || showEnding) return;
        e.preventDefault();
        setAlbumOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showStart, battle, dialogue, showEnding]);

  // Áudio 32-bit no Prólogo (respeita autoplay: só inicia após showStart=false)
  useEffect(() => {
    if (!showStart && save.currentMap === 'prologo_bonito') {
      prologueAudio.start(MAP_METADATA.prologo_bonito.audioTrackUrl);
    } else {
      prologueAudio.stop();
    }
    return () => {
      prologueAudio.stop();
    };
  }, [showStart, save.currentMap]);

  // Listeners vindos do Phaser
  useEffect(() => {
    const offDialogue = gameBus.on<string>(
      BUS_EVENTS.INTERACT_DIALOGUE,
      (dialogueId) => {
        if (!dialogueId) return;
        const node = DIALOGUES[dialogueId];
        if (!node) return;
        setDialogue({
          node,
          lineIndex: 0,
          awaitingChoice: false,
          branchLines: null,
          branchIndex: 0,
          pendingChoiceEffects: null,
        });
      }
    );

    const offLocked = gameBus.on<string>(BUS_EVENTS.PORTAL_LOCKED, (msg) => {
      if (!msg) return;
      const tempNode: DialogueNode = {
        id: 'portal_locked_msg',
        lines: [{ speaker: 'Aviso', portrait: 'narrator', text: msg }],
      };
      setDialogue({
        node: tempNode,
        lineIndex: 0,
        awaitingChoice: false,
        branchLines: null,
        branchIndex: 0,
      });
    });

    const offMap = gameBus.on<PlayerMovedPayload>(
      BUS_EVENTS.MAP_CHANGED,
      (payload) => {
        if (!payload) return;
        updateSave((prev) => ({
          ...prev,
          currentMap: payload.mapId,
          playerX: payload.x,
          playerY: payload.y,
          playerFacing: payload.facing,
        }));
      }
    );

    const offMove = gameBus.on<PlayerMovedPayload>(
      BUS_EVENTS.PLAYER_MOVED,
      (payload) => {
        if (!payload) return;
        updateSave((prev) => ({
          ...prev,
          currentMap: payload.mapId,
          playerX: payload.x,
          playerY: payload.y,
          playerFacing: payload.facing,
        }));
      }
    );

    return () => {
      offDialogue();
      offLocked();
      offMap();
      offMove();
    };
  }, [updateSave]);

  const handleAdvanceDialogue = useCallback(() => {
    if (!dialogue) return;

    // Se estiver exibindo falas de uma escolha
    if (dialogue.branchLines) {
      const nextBranch = dialogue.branchIndex + 1;
      if (nextBranch < dialogue.branchLines.length) {
        setDialogue({ ...dialogue, branchIndex: nextBranch });
        return;
      }
      const pending = dialogue.pendingChoiceEffects;
      const node = dialogue.node;
      setDialogue(null);
      if (pending) {
        applyStoryEffects(pending);
      }
      applyStoryEffects(node);
      return;
    }

    const nextIdx = dialogue.lineIndex + 1;
    if (nextIdx < dialogue.node.lines.length) {
      setDialogue({ ...dialogue, lineIndex: nextIdx });
      return;
    }

    // Fim das linhas principais: verifica se há escolhas
    if (dialogue.node.choices && dialogue.node.choices.length > 0) {
      setDialogue({ ...dialogue, awaitingChoice: true });
      return;
    }

    const node = dialogue.node;
    setDialogue(null);
    applyStoryEffects(node);
  }, [dialogue, applyStoryEffects]);

  const handleSelectChoice = useCallback(
    (choice: DialogueChoice) => {
      if (!dialogue) return;
      if (choice.replyLines && choice.replyLines.length > 0) {
        setDialogue({
          ...dialogue,
          awaitingChoice: false,
          branchLines: choice.replyLines,
          branchIndex: 0,
          pendingChoiceEffects: choice,
        });
        return;
      }
      const node = dialogue.node;
      setDialogue(null);
      applyStoryEffects(choice);
      applyStoryEffects(node);
    },
    [dialogue, applyStoryEffects]
  );

  // Lógica da Batalha Simbólica
  const handleSelectBattleAction = useCallback((action: BattleAction) => {
    setBattle((prev) => {
      if (!prev || prev.phase !== 'menu') return prev;
      const nextEnemyHp = Math.max(0, prev.enemyHp - action.power);
      const nextPlayerHp = Math.min(
        prev.config.playerMaxHp,
        prev.playerHp + (action.heal ?? 0)
      );

      if (nextEnemyHp === 0) {
        return {
          ...prev,
          enemyHp: 0,
          playerHp: nextPlayerHp,
          phase: 'victory',
          logText: action.playerMessage,
          victoryLineIndex: 0,
        };
      }

      return {
        ...prev,
        enemyHp: nextEnemyHp,
        playerHp: nextPlayerHp,
        phase: 'animating',
        logText: action.playerMessage,
      };
    });

    window.setTimeout(() => {
      setBattle((prev) => {
        if (!prev || prev.phase !== 'animating') return prev;
        const dmg = 12;
        const nextPlayerHp = Math.max(15, prev.playerHp - dmg);
        return {
          ...prev,
          playerHp: nextPlayerHp,
          phase: 'menu',
          logText: `${prev.config.actions.find((a) => prev.logText === a.playerMessage)?.enemyMessage ?? 'A conexão continua forte!'} Escolha sua próxima ação:`,
        };
      });
    }, 1000);
  }, []);

  const handleAdvanceBattle = useCallback(() => {
    if (!battle) return;
    if (battle.phase === 'intro') {
      setBattle({
        ...battle,
        phase: 'menu',
        logText: 'O que Gustavo vai usar para vencer a distância?',
      });
      return;
    }

    if (battle.phase === 'victory') {
      const nextLine = battle.victoryLineIndex + 1;
      if (nextLine < battle.config.victoryLines.length) {
        setBattle({ ...battle, victoryLineIndex: nextLine });
        return;
      }

      const cfg = battle.config;
      setBattle(null);
      applyStoryEffects({
        setFlag: cfg.setFlag,
        giveItemId: cfg.rewardItemId,
        unlockMemoryId: cfg.rewardMemoryId,
        teleportTo: cfg.afterVictoryTeleport,
      });
    }
  }, [battle, applyStoryEffects]);

  const handleResetGame = useCallback(() => {
    const fresh = clearSave();
    fresh.started = true;
    persistSave(fresh);
    setSave(fresh);
    setDialogue(null);
    setBattle(null);
    setShowEnding(false);
    setAlbumOpen(false);
    setShowStart(false);
    gameBus.emit(BUS_EVENTS.LOAD_SAVE, fresh);
    pushToast('Jornada Reiniciada', 'De volta a Bonito (PE)!', 'save');
  }, [pushToast]);

  const handleStartOrContinue = useCallback(() => {
    updateSave((prev) => ({ ...prev, started: true }));
    setShowStart(false);
    gameBus.emit(BUS_EVENTS.LOAD_SAVE, save);
  }, [save, updateSave]);

  const mapMeta = MAP_METADATA[save.currentMap];
  const currentObjective = useMemo(() => {
    if (
      mapMeta.requiredFlagForObjective &&
      save.flags[mapMeta.requiredFlagForObjective] &&
      mapMeta.nextObjective
    ) {
      return mapMeta.nextObjective;
    }
    return mapMeta.objective;
  }, [mapMeta, save.flags]);

  const hasProgress =
    save.started ||
    save.unlockedMemories.length > 0 ||
    Object.keys(save.flags).length > 0;

  return (
    <div className="h-[100dvh] w-screen flex flex-col overflow-hidden bg-[#0e0c18] text-[#f8f5e6]">
      {/* HUD Superior */}
      <header className="shrink-0 bg-[#18152b] border-b-2 border-[#363056] px-2.5 sm:px-4 py-1.5 flex items-center justify-between gap-2 z-20">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-1.5 py-0.5 rounded bg-[#be123c] font-pixel text-[8px] sm:text-[9px] text-white">
              {mapMeta.chapterLabel}
            </span>
            <h1 className="font-retro text-lg sm:text-xl font-bold text-[#fde047] truncate flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-[#fb7185]" />
              {mapMeta.title}
            </h1>
          </div>
          <p className="font-retro text-sm sm:text-base text-[#cbd5e1] truncate flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 shrink-0 text-[#38bdf8]" />
            {currentObjective}
          </p>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            aria-label={isMuted ? 'Ativar áudio' : 'Silenciar áudio'}
            title={isMuted ? 'Ativar áudio (M)' : 'Silenciar áudio (M)'}
            onClick={() => setIsMuted(prologueAudio.toggleMute())}
            className="p-1.5 rounded bg-[#232038] hover:bg-[#332e54] border border-[#453f66] text-[#fde047] focus:ring-2 focus:ring-[#fde047] cursor-pointer"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-[#f87171]" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#4ade80]" />
            )}
          </button>

          <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded bg-[#232038] border border-[#453f66] font-pixel text-[9px] text-[#fde047]">
            <Award className="w-3.5 h-3.5" />
            {save.items.length}/{Object.keys(ITEMS).length}
          </div>

          <button
            type="button"
            onClick={() => setAlbumOpen(true)}
            className="px-2.5 py-1.5 rounded bg-[#2d6cdf] hover:bg-[#3b82f6] active:translate-y-0.5 text-white font-pixel text-[9px] sm:text-[10px] flex items-center gap-1.5 shadow cursor-pointer"
          >
            <BookHeart className="w-3.5 h-3.5" />
            <span>ÁLBUM</span>
            <span className="px-1 rounded bg-[#1e3a8a] text-[#fde047]">
              {save.unlockedMemories.length}/{MEMORIES.length}
            </span>
          </button>
        </div>
      </header>

      {/* Área Principal do Jogo (Phaser + Overlays) */}
      <main className="relative flex-1 min-h-0 flex items-center justify-center bg-[#0a0912] overflow-hidden p-1 sm:p-3">
        <div className="w-full h-full max-w-[920px] flex items-center justify-center relative">
          <PhaserGame initialSave={save} />
        </div>

        {/* Toasts de Conquista */}
        <div className="absolute top-2 right-2 z-30 flex flex-col gap-1.5 pointer-events-none max-w-xs">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="gba-box rounded px-3 py-2 shadow-lg animate-bounce"
            >
              <div className="font-pixel text-[9px] text-[#be123c]">
                {t.title}
              </div>
              <div className="font-retro text-lg font-bold text-[#1f2430] leading-none mt-0.5">
                {t.subtitle}
              </div>
            </div>
          ))}
        </div>

        {/* Caixa de Diálogo GBA na parte inferior da área do jogo */}
        {dialogue && (
          <div className="absolute inset-x-0 bottom-0 z-30">
            <DialogBox
              dialogue={dialogue}
              onAdvance={handleAdvanceDialogue}
              onSelectChoice={handleSelectChoice}
              onClose={() => setDialogue(null)}
              externalExitSignal={dialogExitSignal}
            />
          </div>
        )}
      </main>

      {/* Controles Virtuais Touch (visíveis apenas em mobile/tablet < md) */}
      <footer className="md:hidden shrink-0 bg-[#141222] border-t-2 border-[#363056] z-20">
        <VirtualControls
          onAction={() => {
            if (dialogue) {
              handleAdvanceDialogue();
            } else {
              gameBus.emit(BUS_EVENTS.ACTION_PRESS);
            }
          }}
          onCancel={() => {
            if (dialogue) {
              setDialogExitSignal((n) => n + 1);
            } else if (!battle && !showStart && !showEnding) {
              setAlbumOpen((o) => !o);
            }
          }}
        />
      </footer>

      {/* Dica discreta de teclado no Desktop */}
      <footer className="hidden md:flex shrink-0 bg-[#141222] border-t border-[#2a2744] px-4 py-1 items-center justify-between text-sm font-retro text-[#94a3b8]">
        <span>
          Controles: Setas ou WASD para mover • Enter / Espaço para interagir •
          Esc para Álbum de Memórias
        </span>
        <span>Gleica &amp; Gustavo: Parte 1 • Salvo automaticamente</span>
      </footer>

      {/* Modais */}
      {showStart && (
        <StartScreen
          hasProgress={hasProgress}
          onStartOrContinue={handleStartOrContinue}
          onReset={handleResetGame}
        />
      )}

      {battle && (
        <BattleModal
          battle={battle}
          onSelectAction={handleSelectBattleAction}
          onAdvanceIntroOrVictory={handleAdvanceBattle}
        />
      )}

      {albumOpen && (
        <MemoryAlbumModal
          unlockedMemories={save.unlockedMemories}
          collectedItems={save.items}
          onClose={() => setAlbumOpen(false)}
          onResetGame={handleResetGame}
        />
      )}

      {showEnding && (
        <EndingScreen
          unlockedMemories={save.unlockedMemories}
          collectedItems={save.items}
          onOpenAlbum={() => {
            setShowEnding(false);
            setAlbumOpen(true);
          }}
          onKeepExploring={() => setShowEnding(false)}
          onReset={handleResetGame}
        />
      )}
    </div>
  );
}

export default App;
