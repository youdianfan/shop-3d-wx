import type { LevelConfig, LevelDifficultyTag, LevelMechanic } from '../types/game';

function buildMechanics(levelId: number, tag: LevelDifficultyTag): LevelMechanic[] {
  const mechanics: LevelMechanic[] = [];
  if (levelId >= 5) {
    if (levelId === 5 || tag === 'hard' || levelId % 2 === 1) {
      mechanics.push('frozen');
    }
  }
  if (levelId >= 12) {
    if (levelId === 12 || tag === 'hard' || levelId % 3 === 0) {
      mechanics.push('locked');
    }
  }
  if (levelId >= 20) {
    if (levelId === 20 || tag === 'hard' || levelId % 4 === 0) {
      mechanics.push('conveyor');
    }
  }
  if (levelId >= 30) {
    if (levelId === 30 || tag === 'hard' || levelId % 3 === 1) {
      mechanics.push('mystery');
    }
  }
  if (tag === 'bonus') {
    // 福利爽关只保留轻量机制或纯爽消
    return levelId >= 20 ? ['conveyor'] : [];
  }
  return mechanics;
}

function generateLevelConfig(levelId: number): LevelConfig {
  if (levelId === 1) {
    return {
      levelId: 1,
      timeLimitSec: 120,
      rows: 3,
      cols: 2,
      skuCount: 4,
      totalGroups: 4,
      maxLayers: 1,
      initialEmptySlots: 5,
      mechanics: [],
      difficultyTag: 'tutorial',
    };
  }

  if (levelId === 2) {
    return {
      levelId: 2,
      timeLimitSec: 150,
      rows: 4,
      cols: 3,
      skuCount: 7,
      totalGroups: 11,
      maxLayers: 2,
      initialEmptySlots: 5,
      mechanics: [],
      difficultyTag: 'normal',
    };
  }

  if (levelId === 3) {
    return {
      levelId: 3,
      timeLimitSec: 180,
      rows: 5,
      cols: 3,
      skuCount: 10,
      totalGroups: 18,
      maxLayers: 3,
      initialEmptySlots: 5,
      mechanics: [],
      difficultyTag: 'hard',
    };
  }

  if (levelId === 4) {
    return {
      levelId: 4,
      timeLimitSec: 180,
      rows: 5,
      cols: 3,
      skuCount: 12,
      totalGroups: 20,
      maxLayers: 3,
      initialEmptySlots: 4,
      mechanics: [],
      difficultyTag: 'normal',
    };
  }

  if (levelId >= 5 && levelId <= 15) {
    const progress = (levelId - 5) / 10;
    const isHard = levelId % 3 === 0;
    const tag: LevelDifficultyTag = isHard ? 'hard' : 'normal';
    const rows = 5;
    const cols = 3;
    const maxLayers = levelId >= 10 ? 4 : 3;
    const skuCount = Math.min(18, Math.round(14 + progress * 4) + (isHard ? 1 : 0));
    const totalGroups = Math.min(
      rows * cols * maxLayers - 3,
      Math.round(22 + progress * 10) + (isHard ? 2 : 0)
    );
    return {
      levelId,
      timeLimitSec: Math.round(180 + progress * 30),
      rows,
      cols,
      skuCount,
      totalGroups,
      maxLayers,
      initialEmptySlots: 3,
      mechanics: buildMechanics(levelId, tag),
      difficultyTag: tag,
    };
  }

  // 第 16 关起遵循「普通 → 普通 → 困难 → 福利爽关」波浪循环
  const waveIndex = (levelId - 16) % 4;
  const tag: LevelDifficultyTag =
    waveIndex === 2 ? 'hard' : waveIndex === 3 ? 'bonus' : 'normal';
  const tier = Math.min(1, (levelId - 16) / 34);
  const rows = 5;
  const cols = 3;
  const maxLayers = tag === 'bonus' ? 3 : levelId >= 28 ? 5 : 4;
  const baseSku = Math.round(18 + tier * 7);
  const skuCount =
    tag === 'bonus'
      ? Math.max(12, baseSku - 5)
      : Math.min(25, baseSku + (tag === 'hard' ? 2 : 0));

  const maxCapacityGroups = Math.floor((rows * cols * maxLayers * 3 - 6) / 3);
  const desiredGroups =
    tag === 'bonus'
      ? 24
      : Math.round(28 + tier * 14) + (tag === 'hard' ? 3 : 0);

  return {
    levelId,
    timeLimitSec: tag === 'bonus' ? 210 : Math.round(210 + tier * 30),
    rows,
    cols,
    skuCount,
    totalGroups: Math.min(maxCapacityGroups, desiredGroups),
    maxLayers,
    initialEmptySlots: tag === 'hard' ? 2 : 3,
    mechanics: buildMechanics(levelId, tag),
    difficultyTag: tag,
  };
}

export const LEVEL_CONFIGS: LevelConfig[] = Array.from({ length: 50 }, (_, idx) =>
  generateLevelConfig(idx + 1)
);

export function getLevelConfig(levelId: number): LevelConfig {
  const clamped = Math.max(1, Math.floor(levelId));
  if (clamped <= LEVEL_CONFIGS.length) {
    return LEVEL_CONFIGS[clamped - 1];
  }
  return generateLevelConfig(clamped);
}
