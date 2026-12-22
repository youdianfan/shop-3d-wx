/**
 * 微信小游戏发版与流量主集中配置
 *
 * 【首次提审说明】
 * 微信小游戏需上线后累计达到 1000 UV 才能在微信公众平台开通流量主并生成真实 adunit ID。
 * 首次提审请保持 adEnabled: false（自动启用每日免费体验次数兜底，避免假广告位 ID 报错被拒审）。
 * 开通流量主后，将下方 adUnits 替换为真实广告位 ID，并将 adEnabled 改为 true，执行 npm run build:wx 即可发布变现版。
 */
export const WX_RELEASE_CONFIG = {
  appName: '爆款理货员：3D超市三消',
  /** 首次提审设为 false；开通流量主并填入真实广告位 ID 后改为 true */
  adEnabled: false,
  /** 流量主未开通时的每日免费道具/续命体验次数（确保审核员测试按钮 100% 正常可用） */
  freeDailyBoostQuota: 5,
  adUnits: {
    rewardedVideoId: 'adunit-rewarded-placeholder',
    interstitialId: 'adunit-interstitial-placeholder',
    bannerId: 'adunit-banner-placeholder',
  },
  share: {
    title: '整理货架太解压了！快来试试这款 3D 超市三消',
    imageUrl: 'assets/share-cover.jpg',
  },
  compliance: {
    ageRating: '8+',
    ageTitle: 'CADPA 适龄提示（8+）',
    ageDetails: [
      '1. 本游戏是一款休闲益智类 3D 货架整理三消游戏，适用于年满 8 周岁及以上的用户，建议未成年人在家长监护下使用游戏产品。',
      '2. 本游戏以超市货架整理为背景，画面明亮温馨，无暴力、恐怖、血腥等不良内容，锻炼观察力与空间规划能力。',
      '3. 本游戏为单机休闲体验，无用户间陌生人语音/文字社交系统，无内购充值消费功能。',
    ],
    healthAdviceLines: [
      '抵制不良游戏，拒绝盗版游戏。注意自我保护，谨防受骗上当。',
      '适度游戏益脑，沉迷游戏伤身。合理安排时间，享受健康生活。',
    ],
  },
} as const;
