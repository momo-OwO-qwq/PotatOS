/**
 * 导航栏档位数据
 * ------------------------------------------------------------
 * 档位顺序即视觉顺序：从左到右依次为 指南 / 社区 / 首页 / 日志 / 赞助。
 * 首页固定位于索引 2（5 个档位的正中心）。
 *
 * 本轮（CozyUI+ × MC 染料色 × leafmc.one 排版）：
 * - 每个档位增加 href：导航真正跳转到独立页面，内容不再全部堆在首页；
 * - 每个档位增加 accent：使用 MC 聊天色 / 物品色作为该板块的主题色，
 *   同时用于导航刻度、滑钮高光、页面徽章与背景聚光；
 * - 保留 light（红石信号强度 0–15）：映射到统一滑钮的高光亮度；
 * - 滑钮材质统一使用 CozyUI+ 的金色手柄贴图，不按档位切换物品。
 */

/** 稳定的档位标识，同时用于 DOM 的 data-slot 属性与交互逻辑 */
export type SlotId = 'guide' | 'community' | 'home' | 'logs' | 'sponsor';

/** 单个档位的配置结构 */
export interface Slot {
  /** 逻辑标识 */
  readonly id: SlotId;
  /** 档位中文名称；仅在交互过程中显示在对应档位下方 */
  readonly label: string;
  /** 对应页面路径 */
  readonly href: string;
  /** MC 主题色（取自聊天色 / 物品色板，用于该板块的强调色） */
  readonly accent: string;
  /** 红石信号强度 0–15：映射到统一滑钮的高光强度（不改变材质） */
  readonly light: number;
}

/** 5 个档位的完整数据：主题色取自 MC 聊天色 / 物品色板 */
export const slots = [
  { id: 'guide', label: '指南', href: '/guide/', accent: '#5FECFF', light: 4 },
  { id: 'community', label: '社区', href: '/community/', accent: '#13A045', light: 8 },
  { id: 'home', label: '首页', href: '/', accent: '#FFBF1E', light: 15 },
  { id: 'logs', label: '日志', href: '/logs/', accent: '#B66CDD', light: 10 },
  { id: 'sponsor', label: '赞助', href: '/sponsor/', accent: '#C87363', light: 13 },
] as const satisfies readonly Slot[];

/** 初始档位索引：首页位于正中心 */
export const HOME_INDEX = 2;

/** 导航栏初始激活档位（首页）：activeIndex = 2 */
export const INITIAL_ACTIVE_INDEX = HOME_INDEX;

/** 默认激活档位的 id，与 HOME_INDEX 保持一致 */
export const DEFAULT_SLOT_ID: SlotId = 'home';

/** 档位总数，供布局与交互逻辑复用 */
export const SLOT_COUNT = slots.length;

/** 将路径规范化为无尾斜杠形式，便于匹配当前页面 */
export function normalizePath(path: string): string {
  const trimmed = path.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

/** 根据当前 pathname 找到激活档位；找不到时回退到首页 */
export function activeIndexForPath(pathname: string): number {
  const current = normalizePath(pathname);
  const index = slots.findIndex((slot) => normalizePath(slot.href) === current);
  if (index >= 0) {
    return index;
  }
  // 服务器介绍 / 帮助文档 / 服务器规则都属于“指南”板块，导航仍高亮指南
  const guideSubpaths = ['/guide', '/about', '/help', '/rules'];
  if (
    guideSubpaths.some(
      (path) => current === path || current.startsWith(`${path}/`),
    )
  ) {
    return 0;
  }
  return HOME_INDEX;
}
