import { getUnlockedItems } from '../assets/itemCatalog';
import type { ItemDefinition, LevelConfig, ShelfData, ShelfLayer, SlotData } from '../types/game';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function colorDistance(hexA: string, hexB: string): number {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  return Math.hypot(r1 - r2, g1 - g2, b1 - b2);
}

function shuffleInPlace<T>(arr: T[], rand: () => number): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** 确定性伪随机（同关卡每次开局略有变化也可传入不同 seed） */
function createSeededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * 同色避让：从已解锁商品池中优先挑选主色差异最大的 skuCount 种商品
 */
function pickColorDiverseSkus(
  pool: ItemDefinition[],
  skuCount: number,
  rand: () => number
): ItemDefinition[] {
  const count = Math.min(skuCount, pool.length);
  const candidates = shuffleInPlace([...pool], rand);
  const selected: ItemDefinition[] = [];
  if (candidates.length === 0) return selected;

  selected.push(candidates.shift()!);
  while (selected.length < count && candidates.length > 0) {
    let bestIdx = 0;
    let bestMinDist = -1;
    for (let i = 0; i < candidates.length; i++) {
      let minDist = Infinity;
      for (const chosen of selected) {
        const d = colorDistance(candidates[i].primaryColor, chosen.primaryColor);
        if (d < minDist) minDist = d;
      }
      if (minDist > bestMinDist) {
        bestMinDist = minDist;
        bestIdx = i;
      }
    }
    selected.push(candidates.splice(bestIdx, 1)[0]);
  }
  return selected;
}

function isTripleSame(layer: ShelfLayer): boolean {
  const a = layer[0].itemId;
  return a !== null && a === layer[1].itemId && a === layer[2].itemId;
}

/**
 * 逆向防死局关卡生成器：
 * 1. 商品总数严格为 totalGroups * 3，每种商品数量为 3 的倍数
 * 2. 前排预留 initialEmptySlots 个空槽位
 * 3. 开局前排至少强制布置 2 组可直接 1~2 步凑齐消除的商品
 * 4. 防自动消除校验：禁止任何单个货架的同一层直接出现 3 个相同 itemId
 * 5. 同色避让 + 进阶障碍（冰冻、锁链、传送带、盲盒）安全摆放
 */
export function generateLevelShelves(
  config: LevelConfig,
  unlockedZones: number[],
  seed = Date.now()
): { shelves: ShelfData[]; usedItemIds: string[] } {
  const rand = createSeededRandom(seed ^ (config.levelId * 2654435761));
  const availablePool = getUnlockedItems(unlockedZones, config.skuCount);
  const chosenItems = pickColorDiverseSkus(availablePool, config.skuCount, rand);
  const usedItemIds = chosenItems.map((i) => i.id);

  // 1. 生成严格为 3 的倍数的组列表
  const groupItemIds: string[] = [];
  for (let g = 0; g < config.totalGroups; g++) {
    const item = chosenItems[g % chosenItems.length];
    groupItemIds.push(item.id);
  }
  shuffleInPlace(groupItemIds, rand);

  // 2. 初始化货架网格
  const shelves: ShelfData[] = [];
  const totalShelves = config.rows * config.cols;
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

  // 决定锁链货架（尽量放在中后排角落，避免影响开局操作）
  const lockedShelfIndices = new Set<number>();
  if (config.mechanics.includes('locked') && totalShelves >= 6) {
    const lockCount = config.difficultyTag === 'hard' && totalShelves >= 9 ? 2 : 1;
    const candidateIdx = Array.from({ length: totalShelves }, (_, i) => i).filter(
      (i) => !shelves[i].isConveyor
    );
    shuffleInPlace(candidateIdx, rand);
    for (let i = 0; i < Math.min(lockCount, candidateIdx.length); i++) {
      const idx = candidateIdx[i];
      lockedShelfIndices.add(idx);
      shelves[idx].isLocked = true;
      shelves[idx].unlockRequirement = config.difficultyTag === 'hard' ? 3 : 2;
    }
  }

  const totalItemsNeeded = config.totalGroups * 3;
  const frontCapacity = totalShelves * 3;
  const unlockedShelves = shelves
    .map((s, idx) => ({ s, idx }))
    .filter(({ idx }) => !lockedShelfIndices.has(idx));

  // 保证至少预留 initialEmptySlots 个空槽（在未锁定货架的前排）
  const safeEmptySlots = Math.min(
    Math.max(1, config.initialEmptySlots),
    Math.max(1, unlockedShelves.length * 3 - 6)
  );

  // 3. 创建层结构：保证有足够槽位容纳所有商品 + 前排空位
  const minRequiredSlots = totalItemsNeeded + safeEmptySlots;
  const layersPerShelf = Math.max(
    1,
    Math.min(config.maxLayers, Math.ceil(minRequiredSlots / frontCapacity))
  );

  for (const shelf of shelves) {
    for (let l = 0; l < layersPerShelf; l++) {
      shelf.layers.push([{ itemId: null }, { itemId: null }, { itemId: null }]);
    }
  }

  // 4. 在未锁定货架的前排挑选空槽位
  const emptyFrontCoords: Array<{ shelfIdx: number; slotIdx: number }> = [];
  const frontUnlockedCoords: Array<{ shelfIdx: number; slotIdx: number }> = [];
  for (const { idx } of unlockedShelves) {
    for (let slotIdx = 0; slotIdx < 3; slotIdx++) {
      frontUnlockedCoords.push({ shelfIdx: idx, slotIdx });
    }
  }
  shuffleInPlace(frontUnlockedCoords, rand);

  // 尽量分散在不同货架上留空，避免整个货架前排全空直接漏出后排
  const usedEmptyShelves = new Set<number>();
  for (const coord of frontUnlockedCoords) {
    if (emptyFrontCoords.length >= safeEmptySlots) break;
    if (!usedEmptyShelves.has(coord.shelfIdx) || usedEmptyShelves.size >= unlockedShelves.length) {
      emptyFrontCoords.push(coord);
      usedEmptyShelves.add(coord.shelfIdx);
    }
  }
  const emptyKeySet = new Set(emptyFrontCoords.map((c) => `${c.shelfIdx}_${c.slotIdx}`));

  // 收集可填充的前排未锁定坐标、前排锁定坐标、以及后排坐标
  const frontOpenSlots: Array<{ shelfIdx: number; layerIdx: number; slotIdx: number }> = [];
  const frontLockedSlots: Array<{ shelfIdx: number; layerIdx: number; slotIdx: number }> = [];
  const backSlots: Array<{ shelfIdx: number; layerIdx: number; slotIdx: number }> = [];

  for (let shelfIdx = 0; shelfIdx < shelves.length; shelfIdx++) {
    for (let layerIdx = 0; layerIdx < shelves[shelfIdx].layers.length; layerIdx++) {
      for (let slotIdx = 0; slotIdx < 3; slotIdx++) {
        if (layerIdx === 0) {
          if (emptyKeySet.has(`${shelfIdx}_${slotIdx}`)) continue;
          if (lockedShelfIndices.has(shelfIdx)) {
            frontLockedSlots.push({ shelfIdx, layerIdx, slotIdx });
          } else {
            frontOpenSlots.push({ shelfIdx, layerIdx, slotIdx });
          }
        } else {
          backSlots.push({ shelfIdx, layerIdx, slotIdx });
        }
      }
    }
  }

  shuffleInPlace(frontOpenSlots, rand);
  shuffleInPlace(frontLockedSlots, rand);
  shuffleInPlace(backSlots, rand);

  // 5. 开局可解性保障：取出前 2 组（6 个商品）优先铺在未锁定的前排不同货架上
  const starterGroupsCount = Math.min(2, groupItemIds.length, Math.floor(frontOpenSlots.length / 3));
  const starterItems: string[] = [];
  for (let i = 0; i < starterGroupsCount; i++) {
    const id = groupItemIds.shift()!;
    starterItems.push(id, id, id);
  }

  // 其余商品展开为 3 倍池并打乱
  const remainingItems: string[] = [];
  for (const id of groupItemIds) {
    remainingItems.push(id, id, id);
  }
  shuffleInPlace(remainingItems, rand);

  // 按顺序填入槽位：先填未锁定前排（先 starterItems），再填锁定前排，再填后排
  const allFillOrder = [...frontOpenSlots, ...frontLockedSlots, ...backSlots];
  const orderedItemPool = [...starterItems, ...remainingItems];

  const starterCoordKeys = new Set<string>();
  const fillCount = Math.min(allFillOrder.length, orderedItemPool.length);
  for (let i = 0; i < fillCount; i++) {
    const coord = allFillOrder[i];
    const itemId = orderedItemPool[i];
    shelves[coord.shelfIdx].layers[coord.layerIdx][coord.slotIdx].itemId = itemId;
    if (i < starterItems.length) {
      starterCoordKeys.add(`${coord.shelfIdx}_${coord.layerIdx}_${coord.slotIdx}`);
    }
  }

  // 6. 移除完全空的后排冗余层（保持货架紧凑）
  for (const shelf of shelves) {
    while (
      shelf.layers.length > 1 &&
      shelf.layers[shelf.layers.length - 1].every((s) => s.itemId === null)
    ) {
      shelf.layers.pop();
    }
  }

  // 7. 防自动消除校验：若某格的某层恰好 3 个相同，则与其他格交换其中 1 个
  fixAutoMatches(shelves);

  // 8. 布置冰冻与盲盒机制（避开开局保障组，确保玩家前几步丝滑流畅）
  if (config.mechanics.includes('frozen')) {
    const freezeTarget = config.difficultyTag === 'hard' ? 4 : 2;
    const candidates: SlotData[] = [];
    shelves.forEach((shelf, shelfIdx) => {
      if (shelf.isLocked) return;
      shelf.layers[0].forEach((slot, slotIdx) => {
        if (slot.itemId && !starterCoordKeys.has(`${shelfIdx}_0_${slotIdx}`)) {
          candidates.push(slot);
        }
      });
    });
    shuffleInPlace(candidates, rand);
    for (let i = 0; i < Math.min(freezeTarget, candidates.length); i++) {
      candidates[i].isFrozen = true;
    }
  }

  if (config.mechanics.includes('mystery')) {
    const mysteryTarget = config.difficultyTag === 'hard' ? 5 : 3;
    const candidates: SlotData[] = [];
    shelves.forEach((shelf, shelfIdx) => {
      if (shelf.isLocked) return;
      shelf.layers[0].forEach((slot, slotIdx) => {
        if (
          slot.itemId &&
          !slot.isFrozen &&
          !starterCoordKeys.has(`${shelfIdx}_0_${slotIdx}`)
        ) {
          candidates.push(slot);
        }
      });
    });
    shuffleInPlace(candidates, rand);
    for (let i = 0; i < Math.min(mysteryTarget, candidates.length); i++) {
      candidates[i].isMystery = true;
    }
  }

  return { shelves, usedItemIds };
}

function fixAutoMatches(shelves: ShelfData[]): void {
  for (let pass = 0; pass < 4; pass++) {
    let foundConflict = false;
    for (let sIdx = 0; sIdx < shelves.length; sIdx++) {
      const shelf = shelves[sIdx];
      for (let lIdx = 0; lIdx < shelf.layers.length; lIdx++) {
        const layer = shelf.layers[lIdx];
        if (!isTripleSame(layer)) continue;
        foundConflict = true;
        const conflictId = layer[0].itemId;

        // 寻找另一个不同货架、同层或任意层的不同商品交换
        let swapped = false;
        for (let oIdx = 0; oIdx < shelves.length && !swapped; oIdx++) {
          if (oIdx === sIdx) continue;
          const otherShelf = shelves[oIdx];
          for (let olIdx = 0; olIdx < otherShelf.layers.length && !swapped; olIdx++) {
            const otherLayer = otherShelf.layers[olIdx];
            for (let osIdx = 0; osIdx < 3; osIdx++) {
              const candidateId = otherLayer[osIdx].itemId;
              if (candidateId && candidateId !== conflictId) {
                // 试探交换，确保不会在对方格制造新三消
                otherLayer[osIdx].itemId = conflictId;
                if (!isTripleSame(otherLayer)) {
                  layer[2].itemId = candidateId;
                  swapped = true;
                  break;
                } else {
                  otherLayer[osIdx].itemId = candidateId;
                }
              }
            }
          }
        }
      }
    }
    if (!foundConflict) break;
  }
}
