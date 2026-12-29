import Phaser from 'phaser';

export const TILE_SIZE = 32;

function fillRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string
) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

/**
 * Gera todos os tiles e sprites pixelados proceduralmente em memória.
 * Assim o jogo roda imediatamente sem depender de imagens externas.
 */
export function generateProceduralTextures(scene: Phaser.Scene): void {
  if (scene.textures.exists('tileset_procedural')) return;

  // 1. Tileset horizontal com 11 tiles de 32x32
  const tileCount = 11;
  const tilesCanvas = scene.textures.createCanvas(
    'tileset_procedural',
    TILE_SIZE * tileCount,
    TILE_SIZE
  );
  if (tilesCanvas) {
    const ctx = tilesCanvas.getContext();
    for (let i = 0; i < tileCount; i++) {
      const ox = i * TILE_SIZE;
      drawTile(ctx, ox, i);
    }
    tilesCanvas.refresh();
  }

  // 2. Sprites de personagens e objetos (32x32)
  createCharacterTexture(scene, 'gustavo', {
    hair: '#222034',
    skin: '#f2c19c',
    shirt: '#2d6cdf',
    pants: '#28354a',
    braces: true,
  });

  createCharacterTexture(scene, 'gleica', {
    hair: '#3a1f1d',
    skin: '#f4c5a3',
    shirt: '#e85d88',
    pants: '#4a2b4f',
    longHair: true,
  });

  createCharacterTexture(scene, 'ricardo', {
    hair: '#1f1f2b',
    skin: '#e7b089',
    shirt: '#2b9348',
    pants: '#2b2d42',
    cap: '#d90429',
  });

  createCharacterTexture(scene, 'vo', {
    hair: '#d9dce3',
    skin: '#f0bfa0',
    shirt: '#9b5de5',
    pants: '#4a4e69',
    glasses: true,
  });

  createCharacterTexture(scene, 'crowd', {
    hair: '#3d2c2e',
    skin: '#e5aa84',
    shirt: '#f4a261',
    pants: '#264653',
  });

  createCharacterTexture(scene, 'amigo', {
    hair: '#1e293b',
    skin: '#e8b48e',
    shirt: '#0ea5e9',
    pants: '#1e293b',
  });

  createCharacterTexture(scene, 'amiga', {
    hair: '#4a2511',
    skin: '#f2c19c',
    shirt: '#a855f7',
    pants: '#3b0764',
    longHair: true,
  });

  createCharacterTexture(scene, 'zeze', {
    hair: '#1c1917',
    skin: '#e8b48e',
    shirt: '#f8fafc',
    pants: '#1e293b',
    cap: '#78350f',
  });

  createCharacterTexture(scene, 'luciano', {
    hair: '#292524',
    skin: '#f0bfa0',
    shirt: '#1e293b',
    pants: '#0f172a',
  });

  createSpeakerTexture(scene);
  createTowerTexture(scene);
  createSignTexture(scene);
}

function drawTile(ctx: CanvasRenderingContext2D, ox: number, id: number): void {
  switch (id) {
    case 0: // Grama clara
      fillRect(ctx, ox, 0, 32, 32, '#6ab04c');
      fillRect(ctx, ox + 4, 6, 4, 2, '#7ed957');
      fillRect(ctx, ox + 20, 18, 4, 2, '#7ed957');
      fillRect(ctx, ox + 12, 26, 2, 2, '#589c3b');
      break;

    case 1: // Árvore / Borda bloqueada
      fillRect(ctx, ox, 0, 32, 32, '#3d7a37');
      fillRect(ctx, ox + 4, 4, 24, 20, '#255c2b');
      fillRect(ctx, ox + 8, 2, 16, 16, '#2f6e34');
      fillRect(ctx, ox + 12, 22, 8, 10, '#6d4c3d');
      break;

    case 2: // Estrada de terra / chão de festa
      fillRect(ctx, ox, 0, 32, 32, '#d4a373');
      fillRect(ctx, ox + 6, 8, 4, 4, '#c08c5c');
      fillRect(ctx, ox + 22, 20, 4, 4, '#c08c5c');
      fillRect(ctx, ox + 14, 14, 2, 2, '#e2b88f');
      break;

    case 3: // Calçamento de Paralelepípedo (blocos/pedras de rua de interior)
      fillRect(ctx, ox, 0, 32, 32, '#6e7280');
      // Fileira 1
      fillRect(ctx, ox + 1, 1, 14, 6, '#9ca3af');
      fillRect(ctx, ox + 17, 1, 14, 6, '#8b92a1');
      // Fileira 2 (desencontrada)
      fillRect(ctx, ox + 1, 9, 8, 6, '#8b92a1');
      fillRect(ctx, ox + 11, 9, 13, 6, '#a5acb8');
      fillRect(ctx, ox + 26, 9, 5, 6, '#949aa8');
      // Fileira 3
      fillRect(ctx, ox + 1, 17, 14, 6, '#a5acb8');
      fillRect(ctx, ox + 17, 17, 14, 6, '#949aa8');
      // Fileira 4 (desencontrada)
      fillRect(ctx, ox + 1, 25, 10, 6, '#949aa8');
      fillRect(ctx, ox + 13, 25, 12, 6, '#8b92a1');
      fillRect(ctx, ox + 27, 25, 4, 6, '#a5acb8');
      break;

    case 4: // Água / Rio
      fillRect(ctx, ox, 0, 32, 32, '#3b82f6');
      fillRect(ctx, ox + 4, 8, 10, 2, '#93c5fd');
      fillRect(ctx, ox + 16, 22, 10, 2, '#93c5fd');
      break;

    case 5: // Palco / Madeira
      fillRect(ctx, ox, 0, 32, 32, '#8d5524');
      fillRect(ctx, ox, 0, 32, 4, '#f59e0b');
      fillRect(ctx, ox + 2, 10, 28, 2, '#70411a');
      fillRect(ctx, ox + 2, 22, 28, 2, '#70411a');
      break;

    case 6: // Fogueira de São João
      fillRect(ctx, ox, 0, 32, 32, '#b8b8c8');
      fillRect(ctx, ox + 6, 22, 20, 6, '#7f4f24');
      fillRect(ctx, ox + 10, 12, 12, 12, '#f97316');
      fillRect(ctx, ox + 12, 6, 8, 10, '#facc15');
      fillRect(ctx, ox + 14, 14, 4, 6, '#fef08a');
      break;

    case 7: // Asfalto Rota PE 142 km
      fillRect(ctx, ox, 0, 32, 32, '#374151');
      fillRect(ctx, ox + 12, 14, 8, 4, '#fbbf24');
      fillRect(ctx, ox + 2, 4, 4, 2, '#4b5563');
      fillRect(ctx, ox + 24, 26, 4, 2, '#4b5563');
      break;

    case 8: // Piso festivo / bandeirinhas
      fillRect(ctx, ox, 0, 32, 32, '#d4a373');
      fillRect(ctx, ox + 2, 2, 6, 6, '#ef4444');
      fillRect(ctx, ox + 12, 2, 6, 6, '#3b82f6');
      fillRect(ctx, ox + 22, 2, 6, 6, '#facc15');
      break;

    case 9: // Portal / Tapete de saída
      fillRect(ctx, ox, 0, 32, 32, '#f59e0b');
      fillRect(ctx, ox + 4, 4, 24, 24, '#fde68a');
      fillRect(ctx, ox + 10, 10, 12, 12, '#f97316');
      break;

    case 10: // Jardim / Flores românticas
      fillRect(ctx, ox, 0, 32, 32, '#6ab04c');
      fillRect(ctx, ox + 6, 6, 6, 6, '#f43f5e');
      fillRect(ctx, ox + 8, 8, 2, 2, '#fde047');
      fillRect(ctx, ox + 20, 18, 6, 6, '#ec4899');
      fillRect(ctx, ox + 22, 20, 2, 2, '#fde047');
      break;
  }
}

interface CharPalette {
  hair: string;
  skin: string;
  shirt: string;
  pants: string;
  braces?: boolean;
  longHair?: boolean;
  cap?: string;
  glasses?: boolean;
}

function createCharacterTexture(
  scene: Phaser.Scene,
  key: string,
  palette: CharPalette
): void {
  const tex = scene.textures.createCanvas(`sprite_${key}`, 32, 32);
  if (!tex) return;
  const ctx = tex.getContext();

  // Sombra
  fillRect(ctx, 8, 28, 16, 3, 'rgba(0,0,0,0.3)');

  // Cabelo comprido atrás
  if (palette.longHair) {
    fillRect(ctx, 7, 6, 18, 14, palette.hair);
  }

  // Cabeça
  fillRect(ctx, 9, 5, 14, 12, palette.skin);

  // Cabelo topo
  fillRect(ctx, 8, 3, 16, 5, palette.hair);
  if (palette.cap) {
    fillRect(ctx, 7, 2, 18, 5, palette.cap);
    fillRect(ctx, 11, 5, 12, 2, palette.cap);
  }

  // Olhos
  fillRect(ctx, 11, 10, 2, 3, '#1a1a2e');
  fillRect(ctx, 19, 10, 2, 3, '#1a1a2e');

  if (palette.glasses) {
    fillRect(ctx, 10, 9, 4, 4, 'rgba(255,255,255,0.45)');
    fillRect(ctx, 18, 9, 4, 4, 'rgba(255,255,255,0.45)');
    fillRect(ctx, 14, 10, 4, 1, '#333');
  }

  // Sorriso / Aparelho do Gustavo
  if (palette.braces) {
    fillRect(ctx, 13, 14, 6, 2, '#e2e8f0');
    fillRect(ctx, 14, 14, 1, 2, '#94a3b8');
    fillRect(ctx, 17, 14, 1, 2, '#94a3b8');
  }

  // Corpo / Camiseta
  fillRect(ctx, 9, 17, 14, 7, palette.shirt);
  fillRect(ctx, 7, 17, 2, 6, palette.skin);
  fillRect(ctx, 23, 17, 2, 6, palette.skin);

  // Calça e sapatos
  fillRect(ctx, 10, 24, 5, 5, palette.pants);
  fillRect(ctx, 17, 24, 5, 5, palette.pants);
  fillRect(ctx, 9, 28, 6, 2, '#1e1e24');
  fillRect(ctx, 17, 28, 6, 2, '#1e1e24');

  tex.refresh();
}

function createSpeakerTexture(scene: Phaser.Scene): void {
  const tex = scene.textures.createCanvas('sprite_speaker', 32, 32);
  if (!tex) return;
  const ctx = tex.getContext();

  fillRect(ctx, 5, 2, 22, 28, '#1e293b');
  fillRect(ctx, 7, 4, 18, 24, '#334155');
  // Tweeter superior
  fillRect(ctx, 12, 6, 8, 6, '#0f172a');
  fillRect(ctx, 14, 8, 4, 2, '#f59e0b');
  // Woofer inferior
  fillRect(ctx, 10, 15, 12, 10, '#0f172a');
  fillRect(ctx, 13, 18, 6, 4, '#64748b');

  tex.refresh();
}

function createTowerTexture(scene: Phaser.Scene): void {
  const tex = scene.textures.createCanvas('sprite_tower', 32, 32);
  if (!tex) return;
  const ctx = tex.getContext();

  fillRect(ctx, 6, 28, 20, 3, 'rgba(0,0,0,0.35)');
  fillRect(ctx, 14, 6, 4, 22, '#94a3b8');
  fillRect(ctx, 10, 14, 12, 3, '#64748b');
  fillRect(ctx, 8, 22, 16, 6, '#475569');
  // Luz da antena
  fillRect(ctx, 14, 2, 4, 4, '#ef4444');
  fillRect(ctx, 9, 4, 3, 2, '#38bdf8');
  fillRect(ctx, 20, 4, 3, 2, '#38bdf8');

  tex.refresh();
}

function createSignTexture(scene: Phaser.Scene): void {
  const tex = scene.textures.createCanvas('sprite_sign', 32, 32);
  if (!tex) return;
  const ctx = tex.getContext();

  fillRect(ctx, 14, 18, 4, 10, '#6d4c3d');
  fillRect(ctx, 5, 7, 22, 13, '#b07d4f');
  fillRect(ctx, 7, 9, 18, 9, '#e6ccb2');
  fillRect(ctx, 9, 11, 14, 2, '#5c4033');
  fillRect(ctx, 9, 15, 10, 2, '#5c4033');

  tex.refresh();
}
