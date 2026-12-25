/**
 * 赞助页数据
 * ------------------------------------------------------------
 * 来源：PotatOS 原文档仓库的赞助名单（已迁移至本站）。
 * 保留名称、金额与 QQ 号；头像已从 QQ 头像服务下载到 public/avatars/，
 * 避免页面运行时依赖外部头像接口。
 */
export interface Sponsor {
  /** 展示名称 */
  name: string;
  /** 赞助金额（人民币元） */
  amount: number;
  /** QQ 号（用于头像与数据核对，不在卡片上展示） */
  qid: string;
  /** 本地头像路径 */
  avatar: string;
}

export const sponsors: readonly Sponsor[] = [
  { name: '紫苏', amount: 129.33, qid: '2705463861', avatar: '/avatars/zisu.jpg' },
  { name: '言藥', amount: 100, qid: '1652985508', avatar: '/avatars/yanyao.jpg' },
  { name: 'MikuTSTEA.ANIMASA', amount: 50, qid: '3944311499', avatar: '/avatars/miku.jpg' },
  { name: 'ASwang', amount: 29.33, qid: '2874252526', avatar: '/avatars/aswang.jpg' },
  { name: 'acid_making', amount: 100, qid: '3158604452', avatar: '/avatars/acid.jpg' },
  { name: 'YuYu', amount: 39, qid: '3642138589', avatar: '/avatars/yuyu.jpg' },
  { name: '小时代', amount: 5.2, qid: '356829787', avatar: '/avatars/xiaoshidai.jpg' },
  { name: '神秘杀人犯', amount: 10.4, qid: '3922491470', avatar: '/avatars/shenmi.jpg' },
  { name: '夏残мученики', amount: 10, qid: '3832896498', avatar: '/avatars/xiacan.jpg' },
];

/** 赞助总额（用于页头汇总） */
export const sponsorTotal = sponsors.reduce((sum, sponsor) => sum + sponsor.amount, 0);
