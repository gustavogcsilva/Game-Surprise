import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ActiveDialogueState, DialogueChoice } from '../types/game';
import { PixelPortrait } from './PixelPortrait';

interface DialogBoxProps {
  dialogue: ActiveDialogueState;
  onAdvance: () => void;
  onSelectChoice: (choice: DialogueChoice) => void;
  onClose: () => void;
  externalExitSignal?: number;
}

export function DialogBox({
  dialogue,
  onAdvance,
  onSelectChoice,
  onClose,
  externalExitSignal = 0,
}: DialogBoxProps) {
  const activeLine = dialogue.branchLines
    ? dialogue.branchLines[dialogue.branchIndex]
    : dialogue.node.lines[dialogue.lineIndex];

  const [visibleChars, setVisibleChars] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);

  const fullText = activeLine?.text ?? '';
  const isTyping = visibleChars < fullText.length;

  useEffect(() => {
    setVisibleChars(0);
  }, [fullText]);

  useEffect(() => {
    setConfirmExit(false);
  }, [dialogue.node.id]);

  useEffect(() => {
    if (externalExitSignal > 0) {
      setConfirmExit(true);
    }
  }, [externalExitSignal]);

  useEffect(() => {
    if (!isTyping || confirmExit) return;
    const timer = window.setTimeout(() => {
      setVisibleChars((c) => Math.min(c + 2, fullText.length));
    }, 22);
    return () => window.clearTimeout(timer);
  }, [visibleChars, fullText, isTyping, confirmExit]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault();
        e.stopPropagation();
        setConfirmExit((prev) => !prev);
        return;
      }

      if (confirmExit) return;

      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (isTyping) {
          setVisibleChars(fullText.length);
        } else if (!dialogue.awaitingChoice) {
          onAdvance();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [
    isTyping,
    fullText.length,
    dialogue.awaitingChoice,
    onAdvance,
    confirmExit,
  ]);

  if (!activeLine) return null;

  const handleBoxClick = () => {
    if (confirmExit) return;
    if (isTyping) {
      setVisibleChars(fullText.length);
    } else if (!dialogue.awaitingChoice) {
      onAdvance();
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-2 sm:px-4 pb-2 pointer-events-auto">
      {confirmExit && (
        <div className="mb-2 gba-box-dark rounded-md p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-retro text-lg sm:text-xl text-[#fde047]">
            Deseja sair da conversa?
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              autoFocus
              onClick={() => setConfirmExit(false)}
              className="px-3 py-1.5 rounded bg-[#2d6cdf] hover:bg-[#3b82f6] focus:ring-2 focus:ring-[#fde047] text-white font-pixel text-[10px] cursor-pointer"
            >
              CONTINUAR
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded bg-[#be123c] hover:bg-[#e11d48] focus:ring-2 focus:ring-[#fde047] text-white font-pixel text-[10px] cursor-pointer"
            >
              SAIR
            </button>
          </div>
        </div>
      )}

      {!confirmExit &&
        dialogue.awaitingChoice &&
        dialogue.node.choices &&
        !isTyping && (
          <div className="mb-2 flex flex-col sm:flex-row gap-2 justify-end">
            {dialogue.node.choices.map((choice, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectChoice(choice)}
                className="gba-box px-3 py-2 text-left text-base sm:text-lg font-bold hover:bg-[#fde68a] focus:ring-2 focus:ring-[#e11d48] active:translate-y-0.5 transition cursor-pointer"
              >
                ▶ {choice.label}
              </button>
            ))}
          </div>
        )}

      <div
        onClick={handleBoxClick}
        className="gba-box rounded-md p-2.5 sm:p-3.5 flex items-start gap-3 cursor-pointer relative"
      >
        <PixelPortrait id={activeLine.portrait} size="md" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-0.5">
            <span className="font-pixel text-[10px] sm:text-xs text-[#7c2d12] uppercase tracking-wide truncate">
              {activeLine.speaker}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              {!dialogue.awaitingChoice && !isTyping && !confirmExit && (
                <span className="font-pixel text-[10px] text-[#e11d48] animate-bounce">
                  ▼
                </span>
              )}
              <button
                type="button"
                aria-label="Sair da conversa"
                onClick={(e) => {
                  e.stopPropagation();
                  setConfirmExit(true);
                }}
                className="px-2 py-0.5 rounded bg-[#e2e8f0] hover:bg-[#fecdd3] text-[#881337] border border-[#94a3b8] font-pixel text-[8px] sm:text-[9px] flex items-center gap-1 focus:ring-2 focus:ring-[#e11d48] cursor-pointer"
              >
                <X className="w-3 h-3" />
                SAIR
              </button>
            </div>
          </div>
          <p className="font-retro text-lg sm:text-xl leading-snug text-[#1f2430] min-h-[3.2rem]">
            {fullText.slice(0, visibleChars)}
          </p>
        </div>
      </div>
    </div>
  );
}
