import type { LevelConfig, LevelDifficultyTag, LevelMechanic } from '../types/GameTypes';

function buildMechanics(levelId: number, tag: LevelDifficultyTag): LevelMechanic[] {
  const mechanics: LevelMechanic[] = [];
  if (levelId >= 5 && (levelId === 5 || tag === 'hard' || levelId % 2 === 1)) mechanics.push('frozen');
  if (levelId >= 12 && (levelId === 12 || tag === 'hard' || levelId % 3 === 0)) mechanics.push('locked');
  if (levelId >= 20 && (levelId === 20 || tag === 'hard' || levelId % 4 === 0)) mechanics.push('conveyor');
  if (levelId >= 30 && (levelId === 30 || tag === 'hard' || levelId % 3 === 1)) mechanics.push('mystery');
  if (tag === 'bonus') return levelId >= 20 ? ['conveyor'] : [];
  return mechanics;
}

export function getLevelConfig(levelId: number): LevelConfig {
  const id = Math.max(1, Math.floor(levelId));
  if (id === 1) {
    return { levelId: 1, timeLimitSec: 120, rows: 3, cols: 2, skuCount: 4, totalGroups: 4, maxLayers: 1, initialEmptySlots: 5, mechanics: [], difficultyTag: 'tutorial' };
  }
  if (id === 2) {
    return { levelId: 2, timeLimitSec: 150, rows: 4, cols: 3, skuCount: 7, totalGroups: 11, maxLayers: 2, initialEmptySlots: 5, mechanics: [], difficultyTag: 'normal' };
  }
  if (id === 3) {
    return { levelId: 3, timeLimitSec: 180, rows: 5, cols: 3, skuCount: 10, totalGroups: 18, maxLayers: 3, initialEmptySlots: 5, mechanics: [], difficultyTag: 'hard' };
  }
  if (id === 4) {
    return { levelId: 4, timeLimitSec: 180, rows: 5, cols: 3, skuCount: 12, totalGroups: 20, maxLayers: 3, initialEmptySlots: 4, mechanics: [], difficultyTag: 'normal' };
  }
  if (id <= 15) {
    const p = (id - 5) / 10;
    const isHard = id % 3 === 0;
    const tag: LevelDifficultyTag = isHard ? 'hard' : 'normal';
    const rows = 5;
    const cols = 3;
    const maxLayers = id >= 10 ? 4 : 3;
    return {
      levelId: id,
      timeLimitSec: Math.round(180 + p * 30),
      rows,
      cols,
      skuCount: Math.min(18, Math.round(14 + p * 4) + (isHard ? 1 : 0)),
      totalGroups: Math.min(rows * cols * maxLayers - 3, Math.round(22 + p * 10) + (isHard ? 2 : 0)),
      maxLayers,
      initialEmptySlots: 3,
      mechanics: buildMechanics(id, tag),
      difficultyTag: tag,
    };
  }

  const wave = (id - 16) % 4;
  const tag: LevelDifficultyTag = wave === 2 ? 'hard' : wave === 3 ? 'bonus' : 'normal';
  const tier = Math.min(1, (id - 16) / 34);
  const rows = 5;
  const cols = 3;
  const maxLayers = tag === 'bonus' ? 3 : id >= 28 ? 5 : 4;
  const skuCount = tag === 'bonus' ? 14 : Math.min(25, Math.round(18 + tier * 7) + (tag === 'hard' ? 2 : 0));
  const cap = Math.floor((rows * cols * maxLayers * 3 - 6) / 3);
  return {
    levelId: id,
    timeLimitSec: tag === 'bonus' ? 210 : Math.round(210 + tier * 30),
    rows,
    cols,
    skuCount,
    totalGroups: Math.min(cap, tag === 'bonus' ? 24 : Math.round(28 + tier * 14) + (tag === 'hard' ? 3 : 0)),
    maxLayers,
    initialEmptySlots: tag === 'hard' ? 2 : 3,
    mechanics: buildMechanics(id, tag),
    difficultyTag: tag,
  };
}
