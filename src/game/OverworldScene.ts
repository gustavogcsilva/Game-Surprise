import Phaser from 'phaser';
import { MAP_NPCS, MAP_PORTALS } from '../data/story';
import { Direction, MapId, NpcPlacement, SaveData } from '../types/game';
import {
  BUS_EVENTS,
  gameBus,
  TeleportPayload,
  VirtualDirPayload,
} from './eventBus';
import {
  MAP_HEIGHT,
  MAP_WIDTH,
  PROCEDURAL_MAPS,
  SOLID_TILES,
} from './mapData';
import { generateProceduralTextures, TILE_SIZE } from './proceduralAssets';
import { prologueAudio } from './audio/prologueAudio';

interface SpawnedNpc {
  data: NpcPlacement;
  sprite: Phaser.GameObjects.Image;
  indicatorText?: Phaser.GameObjects.Text;
}

export class OverworldScene extends Phaser.Scene {
  private currentMap: MapId = 'prologo_bonito';
  private gridX = 10;
  private gridY = 11;
  private facing: Direction = 'up';
  private flags: Record<string, boolean> = {};

  private player!: Phaser.GameObjects.Image;
  private mapLayer:
    | Phaser.Tilemaps.TilemapLayer
    | Phaser.Tilemaps.TilemapGPULayer
    | null = null;
  private tilemap: Phaser.Tilemaps.Tilemap | null = null;
  private npcs: SpawnedNpc[] = [];
  private portalLabels: Phaser.GameObjects.Text[] = [];
  private festiveObjects: Phaser.GameObjects.GameObject[] = [];
  private stageSpeakers: Phaser.GameObjects.Image[] = [];
  private stageLights: Phaser.GameObjects.Arc[] = [];
  private ferrisAngle = 0;
  private ferrisCenter = { x: 86, y: 78, radius: 42 };
  private ferrisGondolas: Phaser.GameObjects.Rectangle[] = [];
  private ferrisWheelGraphics: Phaser.GameObjects.Graphics | null = null;
  private unsubBeat: (() => void) | null = null;

  private isMoving = false;
  private isLocked = false;
  private isTransitioning = false;
  private virtualDir: Direction | null = null;

  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private keyW?: Phaser.Input.Keyboard.Key;
  private keyA?: Phaser.Input.Keyboard.Key;
  private keyS?: Phaser.Input.Keyboard.Key;
  private keyD?: Phaser.Input.Keyboard.Key;
  private keyEnter?: Phaser.Input.Keyboard.Key;
  private keySpace?: Phaser.Input.Keyboard.Key;

  private unsubscribers: Array<() => void> = [];

  constructor() {
    super('OverworldScene');
  }

  create(): void {
    generateProceduralTextures(this);

    this.cameras.main.setBackgroundColor('#0e0c18');
    this.cameras.main.setBounds(
      0,
      0,
      MAP_WIDTH * TILE_SIZE,
      MAP_HEIGHT * TILE_SIZE
    );

    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.keyW = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
      this.keyA = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
      this.keyS = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
      this.keyD = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
      this.keyEnter = this.input.keyboard.addKey(
        Phaser.Input.Keyboard.KeyCodes.ENTER
      );
      this.keySpace = this.input.keyboard.addKey(
        Phaser.Input.Keyboard.KeyCodes.SPACE
      );
    }

    this.registerBusListeners();
    this.loadMap(this.currentMap, this.gridX, this.gridY, this.facing);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.unsubscribers.forEach((off) => off());
      this.unsubscribers = [];
      this.clearFestiveDecor();
    });

    gameBus.emit(BUS_EVENTS.SCENE_READY);
  }

  private registerBusListeners(): void {
    this.unsubscribers.push(
      gameBus.on<VirtualDirPayload>(BUS_EVENTS.VIRTUAL_DIR, (dir) => {
        this.virtualDir = dir ?? null;
      }),
      gameBus.on(BUS_EVENTS.ACTION_PRESS, () => {
        this.tryInteract();
      }),
      gameBus.on<boolean>(BUS_EVENTS.SET_LOCKED, (locked) => {
        this.isLocked = Boolean(locked);
        if (this.isLocked) {
          this.virtualDir = null;
        }
      }),
      gameBus.on<SaveData>(BUS_EVENTS.LOAD_SAVE, (save) => {
        if (!save) return;
        this.flags = { ...(save.flags ?? {}) };
        this.loadMap(
          save.currentMap,
          save.playerX,
          save.playerY,
          save.playerFacing
        );
      }),
      gameBus.on<TeleportPayload>(BUS_EVENTS.TELEPORT, (payload) => {
        if (!payload) return;
        this.transitionToMap(
          payload.mapId,
          payload.x,
          payload.y,
          this.facing
        );
      }),
      gameBus.on<Record<string, boolean>>(
        BUS_EVENTS.REFRESH_ENTITIES,
        (flags) => {
          if (flags) {
            this.flags = { ...flags };
          }
          this.spawnNpcs();
        }
      )
    );
  }

  private loadMap(
    mapId: MapId,
    spawnX: number,
    spawnY: number,
    facing: Direction
  ): void {
    this.currentMap = mapId;
    this.gridX = spawnX;
    this.gridY = spawnY;
    this.facing = facing;
    this.isMoving = false;

    if (this.mapLayer) {
      this.mapLayer.destroy();
      this.mapLayer = null;
    }
    if (this.tilemap) {
      this.tilemap.destroy();
      this.tilemap = null;
    }

    const matrix = PROCEDURAL_MAPS[mapId];
    this.tilemap = this.make.tilemap({
      data: matrix,
      tileWidth: TILE_SIZE,
      tileHeight: TILE_SIZE,
    });
    const tileset = this.tilemap.addTilesetImage('tileset_procedural');
    if (tileset) {
      this.mapLayer = this.tilemap.createLayer(0, tileset, 0, 0);
    }

    if (!this.player) {
      this.player = this.add.image(
        this.gridToWorld(spawnX),
        this.gridToWorld(spawnY),
        'sprite_gustavo'
      );
      this.player.setDepth(20);
      this.cameras.main.startFollow(this.player, true, 0.14, 0.14);
    } else {
      this.player.setPosition(
        this.gridToWorld(spawnX),
        this.gridToWorld(spawnY)
      );
    }

    this.spawnPortalLabels();
    this.spawnNpcs();
    this.setupFestiveDecor();

    gameBus.emit(BUS_EVENTS.MAP_CHANGED, {
      mapId: this.currentMap,
      x: this.gridX,
      y: this.gridY,
      facing: this.facing,
    });
  }

  private spawnPortalLabels(): void {
    this.portalLabels.forEach((lbl) => lbl.destroy());
    this.portalLabels = [];

    const portals = MAP_PORTALS[this.currentMap] ?? [];
    portals.forEach((p) => {
      const label = this.add
        .text(
          this.gridToWorld(p.x),
          this.gridToWorld(p.y) - 18,
          p.label.toUpperCase(),
          {
            fontFamily: 'monospace',
            fontSize: '9px',
            color: '#fef08a',
            backgroundColor: 'rgba(14,12,24,0.8)',
            padding: { x: 4, y: 2 },
          }
        )
        .setOrigin(0.5)
        .setDepth(15);
      this.portalLabels.push(label);
    });
  }

  private spawnNpcs(): void {
    this.npcs.forEach((n) => {
      n.sprite.destroy();
      n.indicatorText?.destroy();
    });
    this.npcs = [];

    const defs = MAP_NPCS[this.currentMap] ?? [];
    defs.forEach((def) => {
      if (def.requiredFlag && !this.flags[def.requiredFlag]) return;
      if (def.hiddenIfFlag && this.flags[def.hiddenIfFlag]) return;

      const sprite = this.add.image(
        this.gridToWorld(def.x),
        this.gridToWorld(def.y),
        `sprite_${def.spriteKey}`
      );
      sprite.setDepth(18);

      let indicatorText: Phaser.GameObjects.Text | undefined;
      if (def.indicator) {
        const color =
          def.indicator === '♥'
            ? '#fb7185'
            : def.indicator === '!'
              ? '#facc15'
              : '#93c5fd';
        indicatorText = this.add
          .text(
            this.gridToWorld(def.x),
            this.gridToWorld(def.y) - 22,
            def.indicator,
            {
              fontFamily: 'monospace',
              fontSize: '13px',
              fontStyle: 'bold',
              color,
              stroke: '#0e0c18',
              strokeThickness: 3,
            }
          )
          .setOrigin(0.5)
          .setDepth(25);

        this.tweens.add({
          targets: indicatorText,
          y: indicatorText.y - 4,
          duration: 600,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut',
        });
      }

      this.npcs.push({ data: def, sprite, indicatorText });
    });
  }

  update(_time: number, delta: number): void {
    if (this.currentMap === 'prologo_bonito' && this.ferrisWheelGraphics) {
      this.ferrisAngle += (delta / 1000) * 0.45;
      this.drawFerrisWheel();
    }

    if (this.isLocked || this.isTransitioning || this.isMoving) return;

    if (
      (this.keyEnter && Phaser.Input.Keyboard.JustDown(this.keyEnter)) ||
      (this.keySpace && Phaser.Input.Keyboard.JustDown(this.keySpace))
    ) {
      this.tryInteract();
      return;
    }

    const dir = this.getRequestedDirection();
    if (dir) {
      this.attemptMove(dir);
    }
  }

  private getRequestedDirection(): Direction | null {
    if (this.virtualDir) return this.virtualDir;
    if (this.cursors?.up.isDown || this.keyW?.isDown) return 'up';
    if (this.cursors?.down.isDown || this.keyS?.isDown) return 'down';
    if (this.cursors?.left.isDown || this.keyA?.isDown) return 'left';
    if (this.cursors?.right.isDown || this.keyD?.isDown) return 'right';
    return null;
  }

  private attemptMove(dir: Direction): void {
    this.facing = dir;
    const { dx, dy } = this.dirToDelta(dir);
    const targetX = this.gridX + dx;
    const targetY = this.gridY + dy;

    if (!this.isWalkable(targetX, targetY)) {
      return;
    }

    this.isMoving = true;
    this.gridX = targetX;
    this.gridY = targetY;

    this.tweens.add({
      targets: this.player,
      x: this.gridToWorld(targetX),
      y: this.gridToWorld(targetY),
      duration: 135,
      ease: 'Linear',
      onComplete: () => {
        this.isMoving = false;
        gameBus.emit(BUS_EVENTS.PLAYER_MOVED, {
          mapId: this.currentMap,
          x: this.gridX,
          y: this.gridY,
          facing: this.facing,
        });
        this.checkPortalAtCurrentTile();
      },
    });
  }

  private isWalkable(x: number, y: number): boolean {
    if (x < 0 || y < 0 || x >= MAP_WIDTH || y >= MAP_HEIGHT) return false;
    const tileId = PROCEDURAL_MAPS[this.currentMap][y][x];
    if (SOLID_TILES.has(tileId)) return false;

    const npcBlocking = this.npcs.some(
      (n) => n.data.x === x && n.data.y === y
    );
    return !npcBlocking;
  }

  private checkPortalAtCurrentTile(): void {
    const portals = MAP_PORTALS[this.currentMap] ?? [];
    const portal = portals.find(
      (p) => p.x === this.gridX && p.y === this.gridY
    );
    if (!portal) return;

    if (portal.requiredFlag && !this.flags[portal.requiredFlag]) {
      gameBus.emit(
        BUS_EVENTS.PORTAL_LOCKED,
        portal.lockedMessage ?? 'Você ainda precisa concluir algo aqui antes.'
      );
      return;
    }

    this.transitionToMap(
      portal.targetMap,
      portal.spawnX,
      portal.spawnY,
      this.facing
    );
  }

  private transitionToMap(
    targetMap: MapId,
    spawnX: number,
    spawnY: number,
    facing: Direction
  ): void {
    if (this.isTransitioning) return;
    this.isTransitioning = true;
    this.virtualDir = null;

    this.cameras.main.fadeOut(220, 14, 12, 24);
    this.cameras.main.once(
      Phaser.Cameras.Scene2D.Events.FADE_OUT_COMPLETE,
      () => {
        this.loadMap(targetMap, spawnX, spawnY, facing);
        this.cameras.main.fadeIn(220, 14, 12, 24);
        this.cameras.main.once(
          Phaser.Cameras.Scene2D.Events.FADE_IN_COMPLETE,
          () => {
            this.isTransitioning = false;
          }
        );
      }
    );
  }

  private tryInteract(): void {
    if (this.isLocked || this.isTransitioning || this.isMoving) return;

    const { dx, dy } = this.dirToDelta(this.facing);
    const frontX = this.gridX + dx;
    const frontY = this.gridY + dy;

    // 1. Procura NPC exatamente na frente
    let target = this.npcs.find(
      (n) => n.data.x === frontX && n.data.y === frontY
    );

    // 2. Fallback amigável: se não houver na frente, verifica qualquer adjacente
    if (!target) {
      target = this.npcs.find(
        (n) =>
          Math.abs(n.data.x - this.gridX) + Math.abs(n.data.y - this.gridY) ===
          1
      );
    }

    if (target) {
      gameBus.emit(BUS_EVENTS.INTERACT_DIALOGUE, target.data.dialogueId);
    }
  }

  private dirToDelta(dir: Direction): { dx: number; dy: number } {
    switch (dir) {
      case 'up':
        return { dx: 0, dy: -1 };
      case 'down':
        return { dx: 0, dy: 1 };
      case 'left':
        return { dx: -1, dy: 0 };
      case 'right':
        return { dx: 1, dy: 0 };
    }
  }

  private clearFestiveDecor(): void {
    if (this.unsubBeat) {
      this.unsubBeat();
      this.unsubBeat = null;
    }
    this.festiveObjects.forEach((obj) => obj.destroy());
    this.festiveObjects = [];
    this.stageSpeakers = [];
    this.stageLights = [];
    this.ferrisGondolas = [];
    this.ferrisWheelGraphics = null;
  }

  private setupFestiveDecor(): void {
    this.clearFestiveDecor();
    if (this.currentMap !== 'prologo_bonito') return;

    // 1. Roda-gigante animada ao fundo/lateral esquerda do pátio
    const baseGfx = this.add.graphics().setDepth(12);
    baseGfx.lineStyle(3, 0x94a3b8, 1);
    baseGfx.strokeTriangle(
      this.ferrisCenter.x,
      this.ferrisCenter.y,
      this.ferrisCenter.x - 24,
      this.ferrisCenter.y + 48,
      this.ferrisCenter.x + 24,
      this.ferrisCenter.y + 48
    );
    this.festiveObjects.push(baseGfx);

    this.ferrisWheelGraphics = this.add.graphics().setDepth(13);
    this.festiveObjects.push(this.ferrisWheelGraphics);

    const gondolaColors = [
      0xf43f5e, 0xfacc15, 0x38bdf8, 0x22c55e, 0xa855f7, 0xf97316,
    ];
    for (let i = 0; i < 6; i++) {
      const g = this.add
        .rectangle(0, 0, 10, 10, gondolaColors[i % gondolaColors.length])
        .setStrokeStyle(1, 0x1e293b)
        .setDepth(14);
      this.ferrisGondolas.push(g);
      this.festiveObjects.push(g);
    }
    this.drawFerrisWheel();

    // 2. Caixas de som e luzes do palco (sincronizadas com o BPM do áudio)
    const speakerPositions = [
      { x: 6, y: 2 },
      { x: 13, y: 2 },
    ];
    speakerPositions.forEach((pos) => {
      const spk = this.add
        .image(
          this.gridToWorld(pos.x),
          this.gridToWorld(pos.y),
          'sprite_speaker'
        )
        .setDepth(19);
      this.stageSpeakers.push(spk);
      this.festiveObjects.push(spk);
    });

    const lightColors = [0xfde047, 0xf43f5e, 0x38bdf8, 0xa855f7];
    for (let i = 0; i < 4; i++) {
      const light = this.add
        .circle(
          this.gridToWorld(7 + i * 2),
          this.gridToWorld(1) + 4,
          6,
          lightColors[i],
          0.65
        )
        .setDepth(21);
      this.stageLights.push(light);
      this.festiveObjects.push(light);
    }

    const banner = this.add
      .text(
        this.gridToWorld(10),
        this.gridToWorld(1) - 10,
        '★ ZEZÉ & LUCIANO ★',
        {
          fontFamily: 'monospace',
          fontSize: '9px',
          fontStyle: 'bold',
          color: '#fde047',
          backgroundColor: 'rgba(190,18,60,0.85)',
          padding: { x: 5, y: 2 },
        }
      )
      .setOrigin(0.5)
      .setDepth(22);
    this.festiveObjects.push(banner);

    this.unsubBeat = prologueAudio.onBeat((beat) => {
      if (!this.scene.isActive()) return;
      // Pulso nas caixas de som
      this.stageSpeakers.forEach((spk) => {
        this.tweens.add({
          targets: spk,
          scaleX: 1.12,
          scaleY: 0.92,
          duration: 110,
          yoyo: true,
          ease: 'Sine.easeOut',
        });
      });
      // Alternância nas luzes do palco
      this.stageLights.forEach((light, idx) => {
        const active = (beat + idx) % 2 === 0;
        light.setAlpha(active ? 0.95 : 0.25);
        light.setScale(active ? 1.25 : 0.85);
      });
    });
  }

  private drawFerrisWheel(): void {
    if (!this.ferrisWheelGraphics) return;
    const { x, y, radius } = this.ferrisCenter;
    const gfx = this.ferrisWheelGraphics;
    gfx.clear();
    gfx.lineStyle(2, 0xe2e8f0, 0.95);
    gfx.strokeCircle(x, y, radius);
    gfx.lineStyle(1, 0xcbd5e1, 0.75);

    const count = this.ferrisGondolas.length;
    for (let i = 0; i < count; i++) {
      const a = this.ferrisAngle + (i * Math.PI * 2) / count;
      const gx = x + Math.cos(a) * radius;
      const gy = y + Math.sin(a) * radius;
      gfx.lineBetween(x, y, gx, gy);
      this.ferrisGondolas[i].setPosition(gx, gy + 3);
    }
  }

  private gridToWorld(coord: number): number {
    return coord * TILE_SIZE + TILE_SIZE / 2;
  }
}
