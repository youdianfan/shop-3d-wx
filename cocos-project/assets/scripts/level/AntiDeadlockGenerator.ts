import { getUnlockedItems } from '../assets/ItemCatalog';
import type { ItemDefinition, LevelConfig, ShelfData, ShelfLayer, SlotData } from '../types/GameTypes';

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function colorDist(a: string, b: string): number {
  const [r1, g1, b1] = hexToRgb(a);
  const [r2, g2, b2] = hexToRgb(b);
  return Math.hypot(r1 - r2, g1 - g2, b1 - b2);
}

function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function isTriple(layer: ShelfLayer): boolean {
  const a = layer[0].itemId;
  return a !== null && a === layer[1].itemId && a === layer[2].itemId;
}

function pickDiverseSkus(pool: ItemDefinition[], count: number): ItemDefinition[] {
  const candidates = shuffle([...pool]);
  const selected: ItemDefinition[] = [];
  if (candidates.length === 0) return selected;
  selected.push(candidates.shift()!);
  while (selected.length < Math.min(count, pool.length) && candidates.length > 0) {
    let bestIdx = 0;
    let bestDist = -1;
    for (let i = 0; i < candidates.length; i++) {
      let minD = Infinity;
      for (const c of selected) {
        const d = colorDist(candidates[i].primaryColor, c.primaryColor);
        if (d < minD) minD = d;
      }
      if (minD > bestDist) {
        bestDist = minD;
        bestIdx = i;
      }
    }
    selected.push(candidates.splice(bestIdx, 1)[0]);
  }
  return selected;
}

export function generateAntiDeadlockLevel(
  config: LevelConfig,
  unlockedZones: number[]
): { shelves: ShelfData[]; usedItemIds: string[] } {
  const pool = getUnlockedItems(unlockedZones, config.skuCount);
  const chosen = pickDiverseSkus(pool, config.skuCount);
  const usedItemIds = chosen.map((c) => c.id);

  const groups: string[] = [];
  for (let g = 0; g < config.totalGroups; g++) {
    groups.push(chosen[g % chosen.length].id);
  }
  shuffle(groups);

  const shelves: ShelfData[] = [];
  for (let r = 0; r < config.rows; r++) {
    for (let c = 0; c < config.cols; c++) {
      const isConveyor = config.mechanics.includes('conveyor') && r === 0;
      shelves.push({
        id: `shelf_${r}_${c}`,
        row: r,
        col: c,
        isConveyor,
        conveyorDir: isConveyor ? 1 : undefined,
        layers: [],
      });
    }
  }

  const lockedSet = new Set<number>();
  if (config.mechanics.includes('locked') && shelves.length >= 6) {
    const lockNum = config.difficultyTag === 'hard' && shelves.length >= 9 ? 2 : 1;
    const cand = shelves.map((_, i) => i).filter((i) => !shelves[i].isConveyor);
    shuffle(cand);
    for (let i = 0; i < Math.min(lockNum, cand.length); i++) {
      const idx = cand[i];
      lockedSet.add(idx);
      shelves[idx].isLocked = true;
      shelves[idx].unlockRequirement = config.difficultyTag === 'hard' ? 3 : 2;
    }
  }

  const unlockedIdx = shelves.map((_, i) => i).filter((i) => !lockedSet.has(i));
  const emptyCount = Math.min(Math.max(1, config.initialEmptySlots), Math.max(1, unlockedIdx.length * 3 - 6));
  const layersPerShelf = Math.max(
    1,
    Math.min(config.maxLayers, Math.ceil((config.totalGroups * 3 + emptyCount) / (shelves.length * 3)))
  );

  for (const s of shelves) {
    for (let l = 0; l < layersPerShelf; l++) {
      s.layers.push([{ itemId: null }, { itemId: null }, { itemId: null }]);
    }
  }

  const frontCoords: Array<{ sIdx: number; slotIdx: number }> = [];
  for (const sIdx of unlockedIdx) {
    for (let slotIdx = 0; slotIdx < 3; slotIdx++) frontCoords.push({ sIdx, slotIdx });
  }
  shuffle(frontCoords);

  const emptyKeys = new Set<string>();
  const usedEmptyShelves = new Set<number>();
  for (const c of frontCoords) {
    if (emptyKeys.size >= emptyCount) break;
    if (!usedEmptyShelves.has(c.sIdx) || usedEmptyShelves.size >= unlockedIdx.length) {
      emptyKeys.add(`${c.sIdx}_${c.slotIdx}`);
      usedEmptyShelves.add(c.sIdx);
    }
  }

  const openFront: Array<{ sIdx: number; lIdx: number; slotIdx: number }> = [];
  const lockedFront: Array<{ sIdx: number; lIdx: number; slotIdx: number }> = [];
  const backSlots: Array<{ sIdx: number; lIdx: number; slotIdx: number }> = [];

  shelves.forEach((shelf, sIdx) => {
    shelf.layers.forEach((_, lIdx) => {
      for (let slotIdx = 0; slotIdx < 3; slotIdx++) {
        if (lIdx === 0) {
          if (emptyKeys.has(`${sIdx}_${slotIdx}`)) continue;
          if (lockedSet.has(sIdx)) lockedFront.push({ sIdx, lIdx, slotIdx });
          else openFront.push({ sIdx, lIdx, slotIdx });
        } else {
          backSlots.push({ sIdx, lIdx, slotIdx });
        }
      }
    });
  });

  shuffle(openFront);
  shuffle(lockedFront);
  shuffle(backSlots);

  const starterCount = Math.min(2, groups.length, Math.floor(openFront.length / 3));
  const starterPool: string[] = [];
  for (let i = 0; i < starterCount; i++) {
    const id = groups.shift()!;
    starterPool.push(id, id, id);
  }
  const restPool: string[] = [];
  for (const id of groups) restPool.push(id, id, id);
  shuffle(restPool);

  const order = [...openFront, ...lockedFront, ...backSlots];
  const allItems = [...starterPool, ...restPool];
  const starterKeys = new Set<string>();

  for (let i = 0; i < Math.min(order.length, allItems.length); i++) {
    const c = order[i];
    shelves[c.sIdx].layers[c.lIdx][c.slotIdx].itemId = allItems[i];
    if (i < starterPool.length) starterKeys.add(`${c.sIdx}_0_${c.slotIdx}`);
  }

  for (const shelf of shelves) {
    while (shelf.layers.length > 1 && shelf.layers[shelf.layers.length - 1].every((s) => s.itemId === null)) {
      shelf.layers.pop();
    }
  }

  // 防自动三消校验
  for (let pass = 0; pass < 4; pass++) {
    for (let sIdx = 0; sIdx < shelves.length; sIdx++) {
      for (let lIdx = 0; lIdx < shelves[sIdx].layers.length; lIdx++) {
        const layer = shelves[sIdx].layers[lIdx];
        if (!isTriple(layer)) continue;
        const badId = layer[0].itemId;
        let swapped = false;
        for (let o = 0; o < shelves.length && !swapped; o++) {
          if (o === sIdx) continue;
          for (const ol of shelves[o].layers) {
            for (let os = 0; os < 3; os++) {
              const cand = ol[os].itemId;
              if (cand && cand !== badId) {
                ol[os].itemId = badId;
                if (!isTriple(ol)) {
                  layer[2].itemId = cand;
                  swapped = true;
                  break;
                } else {
                  ol[os].itemId = cand;
                }
              }
            }
            if (swapped) break;
          }
        }
      }
    }
  }

  if (config.mechanics.includes('frozen')) {
    const slots: SlotData[] = [];
    shelves.forEach((s, si) => {
      if (s.isLocked) return;
      s.layers[0].forEach((slot, idx) => {
        if (slot.itemId && !starterKeys.has(`${si}_0_${idx}`)) slots.push(slot);
      });
    });
    shuffle(slots);
    for (let i = 0; i < Math.min(config.difficultyTag === 'hard' ? 4 : 2, slots.length); i++) {
      slots[i].isFrozen = true;
    }
  }

  if (config.mechanics.includes('mystery')) {
    const slots: SlotData[] = [];
    shelves.forEach((s, si) => {
      if (s.isLocked) return;
      s.layers[0].forEach((slot, idx) => {
        if (slot.itemId && !slot.isFrozen && !starterKeys.has(`${si}_0_${idx}`)) slots.push(slot);
      });
    });
    shuffle(slots);
    for (let i = 0; i < Math.min(config.difficultyTag === 'hard' ? 5 : 3, slots.length); i++) {
      slots[i].isMystery = true;
    }
  }

  return { shelves, usedItemIds };
}
