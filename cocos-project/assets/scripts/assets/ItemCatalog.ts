import type { ItemDefinition } from '../types/GameTypes';

export const ITEM_CATALOG: ItemDefinition[] = [
  // Zone 0: 零食饮料区
  { id: 'cola_can', name: '冰爽可乐', category: 'drink', primaryColor: '#E53935', secondaryColor: '#FFFFFF', accentColor: '#B71C1C', modelPath: 'models/cola_can', unlockZone: 0 },
  { id: 'lemon_soda', name: '青柠汽水', category: 'drink', primaryColor: '#2EBD59', secondaryColor: '#FFF59D', accentColor: '#1B5E20', modelPath: 'models/lemon_soda', unlockZone: 0 },
  { id: 'mineral_water', name: '冰川矿泉水', category: 'drink', primaryColor: '#29B6F6', secondaryColor: '#E1F5FE', accentColor: '#0277BD', modelPath: 'models/mineral_water', unlockZone: 0 },
  { id: 'orange_juice', name: '鲜榨橙汁', category: 'drink', primaryColor: '#FF9800', secondaryColor: '#FFF3E0', accentColor: '#E65100', modelPath: 'models/orange_juice', unlockZone: 0 },
  { id: 'fresh_milk', name: '醇香鲜奶', category: 'drink', primaryColor: '#1E88E5', secondaryColor: '#FFFFFF', accentColor: '#90CAF9', modelPath: 'models/fresh_milk', unlockZone: 0 },
  { id: 'strawberry_milk', name: '草莓牛奶', category: 'drink', primaryColor: '#F06292', secondaryColor: '#FFF0F5', accentColor: '#AD1457', modelPath: 'models/strawberry_milk', unlockZone: 0 },
  { id: 'boba_tea', name: '黑糖珍珠奶茶', category: 'drink', primaryColor: '#D7A86E', secondaryColor: '#4E342E', accentColor: '#FFAB91', modelPath: 'models/boba_tea', unlockZone: 0 },
  { id: 'energy_drink', name: '元气能量饮', category: 'drink', primaryColor: '#7B1FA2', secondaryColor: '#E040FB', accentColor: '#FFD600', modelPath: 'models/energy_drink', unlockZone: 0 },
  { id: 'potato_chips', name: '番茄薯片筒', category: 'snack', primaryColor: '#F4511E', secondaryColor: '#FFE082', accentColor: '#BF360C', modelPath: 'models/potato_chips', unlockZone: 0 },
  { id: 'seaweed_chips', name: '海苔脆片袋', category: 'snack', primaryColor: '#00897B', secondaryColor: '#B2DFDB', accentColor: '#004D40', modelPath: 'models/seaweed_chips', unlockZone: 0 },
  { id: 'butter_cookies', name: '黄油曲奇盒', category: 'snack', primaryColor: '#1565C0', secondaryColor: '#FFD54F', accentColor: '#0D47A1', modelPath: 'models/butter_cookies', unlockZone: 0 },
  { id: 'cup_noodle', name: '豚骨拉面杯', category: 'snack', primaryColor: '#FFCA28', secondaryColor: '#D84315', accentColor: '#FFFFFF', modelPath: 'models/cup_noodle', unlockZone: 0 },

  // Zone 1: 现烤烘焙区
  { id: 'croissant', name: '法式牛角包', category: 'bakery', primaryColor: '#E09F3E', secondaryColor: '#F6D08A', accentColor: '#9E5A14', modelPath: 'models/croissant', unlockZone: 1 },
  { id: 'pink_donut', name: '草莓甜甜圈', category: 'bakery', primaryColor: '#EC407A', secondaryColor: '#F2C185', accentColor: '#FFF176', modelPath: 'models/pink_donut', unlockZone: 1 },
  { id: 'choco_cupcake', name: '奶油纸杯蛋糕', category: 'bakery', primaryColor: '#8D6E63', secondaryColor: '#FFF8E1', accentColor: '#E53935', modelPath: 'models/choco_cupcake', unlockZone: 1 },
  { id: 'french_baguette', name: '香脆法棍', category: 'bakery', primaryColor: '#D48C38', secondaryColor: '#FBE3B5', accentColor: '#8C4E12', modelPath: 'models/french_baguette', unlockZone: 1 },
  { id: 'berry_cake', name: '草莓千层切件', category: 'bakery', primaryColor: '#FFF3E0', secondaryColor: '#FF5252', accentColor: '#F48FB1', modelPath: 'models/berry_cake', unlockZone: 1 },
  { id: 'latte_coffee', name: '现磨拿铁', category: 'bakery', primaryColor: '#6D4C41', secondaryColor: '#D7CCC8', accentColor: '#FFFFFF', modelPath: 'models/latte_coffee', unlockZone: 1 },

  // Zone 2: 生鲜水果区
  { id: 'watermelon', name: '冰镇西瓜块', category: 'fruit', primaryColor: '#FF4757', secondaryColor: '#2ED573', accentColor: '#1E272E', modelPath: 'models/watermelon', unlockZone: 2 },
  { id: 'red_apple', name: '红富士苹果', category: 'fruit', primaryColor: '#E53935', secondaryColor: '#66BB6A', accentColor: '#6D4C41', modelPath: 'models/red_apple', unlockZone: 2 },
  { id: 'sweet_banana', name: '帝王香蕉', category: 'fruit', primaryColor: '#FFD600', secondaryColor: '#FFF59D', accentColor: '#795548', modelPath: 'models/sweet_banana', unlockZone: 2 },
  { id: 'navel_orange', name: '赣南脐橙', category: 'fruit', primaryColor: '#FB8C00', secondaryColor: '#43A047', accentColor: '#FFE0B2', modelPath: 'models/navel_orange', unlockZone: 2 },
  { id: 'golden_pineapple', name: '金钻凤梨', category: 'fruit', primaryColor: '#FBC02D', secondaryColor: '#2E7D32', accentColor: '#E65100', modelPath: 'models/golden_pineapple', unlockZone: 2 },
  { id: 'kyoho_grape', name: '巨峰葡萄', category: 'fruit', primaryColor: '#7E57C2', secondaryColor: '#43A047', accentColor: '#B39DDB', modelPath: 'models/kyoho_grape', unlockZone: 2 },

  // Zone 3: 冷链日用区
  { id: 'cheddar_cheese', name: '车达芝士块', category: 'daily', primaryColor: '#FFB300', secondaryColor: '#FFE082', accentColor: '#FF6F00', modelPath: 'models/cheddar_cheese', unlockZone: 3 },
  { id: 'vanilla_cone', name: '香草甜筒', category: 'daily', primaryColor: '#F48FB1', secondaryColor: '#D7A86E', accentColor: '#FFFDE7', modelPath: 'models/vanilla_cone', unlockZone: 3 },
  { id: 'berry_jam', name: '蓝莓果酱罐', category: 'daily', primaryColor: '#5C6BC0', secondaryColor: '#E53935', accentColor: '#FFFFFF', modelPath: 'models/berry_jam', unlockZone: 3 },
  { id: 'mint_shampoo', name: '清凉洗发露', category: 'daily', primaryColor: '#26C6DA', secondaryColor: '#FFFFFF', accentColor: '#00838F', modelPath: 'models/mint_shampoo', unlockZone: 3 },
  { id: 'laundry_detergent', name: '薰衣草洗衣液', category: 'daily', primaryColor: '#AB47BC', secondaryColor: '#F3E5F5', accentColor: '#FFCA28', modelPath: 'models/laundry_detergent', unlockZone: 3 },
  { id: 'soft_tissue', name: '柔润抽纸盒', category: 'daily', primaryColor: '#42A5F5', secondaryColor: '#FFFFFF', accentColor: '#1565C0', modelPath: 'models/soft_tissue', unlockZone: 3 },
];

const MAP = new Map<string, ItemDefinition>(ITEM_CATALOG.map((i) => [i.id, i]));

export function getItemById(id: string): ItemDefinition {
  return MAP.get(id) ?? ITEM_CATALOG[0];
}

export function getUnlockedItems(unlockedZones: number[], minCount = 30): ItemDefinition[] {
  const set = new Set(unlockedZones);
  const unlocked = ITEM_CATALOG.filter((i) => set.has(i.unlockZone));
  if (unlocked.length >= minCount) return unlocked;
  const extras = ITEM_CATALOG.filter((i) => !set.has(i.unlockZone));
  return [...unlocked, ...extras.slice(0, Math.max(0, minCount - unlocked.length))];
}
