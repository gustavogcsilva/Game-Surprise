import { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { OverworldScene } from './OverworldScene';
import { BUS_EVENTS, gameBus } from './eventBus';
import { SaveData } from '../types/game';

interface PhaserGameProps {
  initialSave: SaveData;
}

export function PhaserGame({ initialSave }: PhaserGameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const gameRef = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      parent: containerRef.current,
      width: 640,
      height: 480,
      backgroundColor: '#0e0c18',
      pixelArt: true,
      antialias: false,
      roundPixels: true,
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      scene: [OverworldScene],
    };

    const game = new Phaser.Game(config);
    gameRef.current = game;

    const offReady = gameBus.on(BUS_EVENTS.SCENE_READY, () => {
      gameBus.emit(BUS_EVENTS.LOAD_SAVE, initialSave);
    });

    return () => {
      offReady();
      game.destroy(true);
      gameRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex items-center justify-center overflow-hidden"
    />
  );
}
