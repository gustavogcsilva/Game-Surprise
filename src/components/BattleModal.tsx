import { useEffect, useState } from 'react';
import { ActiveBattleState, BattleAction } from '../types/game';
import { PixelPortrait } from './PixelPortrait';

interface BattleModalProps {
  battle: ActiveBattleState;
  onSelectAction: (action: BattleAction) => void;
  onAdvanceIntroOrVictory: () => void;
}

export function BattleModal({
  battle,
  onSelectAction,
  onAdvanceIntroOrVictory,
}: BattleModalProps) {
  const { config, playerHp, enemyHp, phase, logText, victoryLineIndex } =
    battle;
  const [fleeMsg, setFleeMsg] = useState<string | null>(null);

  const enemyPct = Math.max(
    0,
    Math.round((enemyHp / config.enemyMaxHp) * 100)
  );
  const playerPct = Math.max(
    0,
    Math.round((playerHp / config.playerMaxHp) * 100)
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (
        (e.key === 'Enter' || e.key === ' ') &&
        (phase === 'intro' || phase === 'victory')
      ) {
        e.preventDefault();
        onAdvanceIntroOrVictory();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, onAdvanceIntroOrVictory]);

  const activeVictoryLine =
    phase === 'victory' ? config.victoryLines[victoryLineIndex] : null;

  return (
    <div className="fixed inset-0 z-40 bg-[#0e0c18]/90 flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-xl gba-box-dark rounded-lg overflow-hidden flex flex-col">
        {/* Arena de Batalha */}
        <div className="bg-gradient-to-b from-[#1e293b] via-[#272643] to-[#1e1b33] p-3 sm:p-5 space-y-4 border-b-4 border-[#6c6394]">
          {/* Inimigo */}
          <div className="flex items-center justify-between gap-3">
            <div className="gba-box rounded px-3 py-2 flex-1 max-w-xs">
              <div className="flex justify-between items-center gap-2">
                <span className="font-pixel text-[10px] sm:text-xs text-[#1f2430] truncate">
                  {config.enemyName}
                </span>
                <span className="font-pixel text-[9px] text-[#64748b]">
                  {config.enemySubtitle}
                </span>
              </div>
              <div className="mt-1.5 h-3 bg-[#cbd5e1] rounded-full overflow-hidden border border-[#334155]">
                <div
                  className="h-full bg-[#ef4444] transition-all duration-300"
                  style={{ width: `${enemyPct}%` }}
                />
              </div>
              <div className="text-right font-retro text-sm text-[#475569]">
                HP {enemyHp}/{config.enemyMaxHp}
              </div>
            </div>

            <div className="animate-pulse">
              <PixelPortrait id="distancia" size="lg" />
            </div>
          </div>

          {/* Jogador */}
          <div className="flex items-center justify-between gap-3">
            <PixelPortrait id="gustavo" size="lg" />

            <div className="gba-box rounded px-3 py-2 flex-1 max-w-xs">
              <div className="flex justify-between items-center gap-2">
                <span className="font-pixel text-[10px] sm:text-xs text-[#1f2430]">
                  GUSTAVO
                </span>
                <span className="font-pixel text-[9px] text-[#e11d48]">
                  ♥ CORAÇÃO
                </span>
              </div>
              <div className="mt-1.5 h-3 bg-[#cbd5e1] rounded-full overflow-hidden border border-[#334155]">
                <div
                  className="h-full bg-[#22c55e] transition-all duration-300"
                  style={{ width: `${playerPct}%` }}
                />
              </div>
              <div className="text-right font-retro text-sm text-[#475569]">
                HP {playerHp}/{config.playerMaxHp}
              </div>
            </div>
          </div>
        </div>

        {/* Caixa de Texto + Ações */}
        <div className="p-3 sm:p-4 bg-[#141222] space-y-3">
          {phase === 'victory' && activeVictoryLine ? (
            <div
              onClick={onAdvanceIntroOrVictory}
              className="gba-box rounded p-3 flex items-start gap-3 cursor-pointer"
            >
              <PixelPortrait id={activeVictoryLine.portrait} size="sm" />
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <span className="font-pixel text-[10px] text-[#7c2d12] uppercase">
                    {activeVictoryLine.speaker}
                  </span>
                  <span className="font-pixel text-[10px] text-[#e11d48] animate-bounce">
                    ▼
                  </span>
                </div>
                <p className="font-retro text-lg sm:text-xl text-[#1f2430] mt-0.5">
                  {activeVictoryLine.text}
                </p>
              </div>
            </div>
          ) : (
            <div
              onClick={() => {
                if (phase === 'intro') onAdvanceIntroOrVictory();
              }}
              className={`gba-box rounded p-3 ${phase === 'intro' ? 'cursor-pointer' : ''}`}
            >
              <p className="font-retro text-lg sm:text-xl text-[#1f2430] min-h-[2.8rem]">
                {fleeMsg ?? logText}
              </p>
              {phase === 'intro' && (
                <p className="text-right font-pixel text-[9px] text-[#e11d48] mt-1 animate-pulse">
                  TOQUE OU ENTER PARA COMEÇAR ▼
                </p>
              )}
            </div>
          )}

          {phase === 'menu' && (
            <div className="grid grid-cols-2 gap-2">
              {config.actions.map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => {
                    setFleeMsg(null);
                    onSelectAction(act);
                  }}
                  className="gba-box rounded p-2 text-left hover:bg-[#fde68a] active:translate-y-0.5 transition cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-pixel text-[10px] sm:text-xs text-[#1e1b4b]">
                      {act.name}
                    </span>
                    <span className="font-pixel text-[8px] px-1.5 py-0.5 rounded bg-[#e2e8f0] text-[#475569]">
                      {act.tag}
                    </span>
                  </div>
                  <p className="font-retro text-sm sm:text-base text-[#475569] leading-tight mt-0.5">
                    {act.description}
                  </p>
                </button>
              ))}

              <button
                type="button"
                onClick={() =>
                  setFleeMsg('Não dá pra fugir! Os 142 km valem cada segundo.')
                }
                className="gba-box rounded p-2 text-left opacity-80 hover:bg-[#fee2e2] cursor-pointer"
              >
                <span className="font-pixel text-[10px] sm:text-xs text-[#991b1b]">
                  FUGIR
                </span>
                <p className="font-retro text-sm sm:text-base text-[#7f1d1d] leading-tight mt-0.5">
                  Desistir da distância? Jamais!
                </p>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
