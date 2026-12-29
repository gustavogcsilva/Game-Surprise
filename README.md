# Gleica & Gustavo: Parte 1

MVP de RPG retrô estilo Game Boy Advance / Pokémon Red na web, criado como homenagem romântica.

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra o endereço exibido no terminal (geralmente `http://localhost:5173`).

## Como gerar o build de produção

```bash
npm run build
npm run preview
```

Os arquivos finais ficam na pasta `dist/`.

## Como editar a história e datas

- Toda a narrativa (diálogos, escolhas, itens/insígnias, memórias do Álbum, batalha contra "Distância & Saudade" e posicionamento de NPCs/portais) está isolada em `src/data/story.ts`.
- Há uma **nota de continuidade** no topo de `src/data/story.ts` indicando onde ajustar as datas de **2010 / 2011**.
- Para substituir mapas procedurais por mapas exportados do **Tiled (JSON)**, veja `TILED_JSON_SUPPORT_INFO` em `src/game/mapData.ts`.
