/**
 * 首页「日志」信息流数据
 * ------------------------------------------------------------
 * 整理自 PotatOS 原文档仓库的日志（2026.mdx），
 * 仅摘录最近几条；保持一句话一条，不写寒暄语。
 */
export type LogTag = '新增' | '优化' | '修复' | '废弃';

export interface LogEntry {
  /** ISO 日期，用于 <time datetime> */
  date: string;
  /** 展示日期（2026.05.10） */
  dateLabel: string;
  /** 变更类型，决定标签小圆点的颜色 */
  tag: LogTag;
  /** 一句话说明 */
  text: string;
}

export const logEntries: readonly LogEntry[] = [
  { date: '2026-05-10', dateLabel: '2026.05.10', tag: '修复', text: '跳过夜晚显示问题' },
  { date: '2026-05-01', dateLabel: '2026.05.01', tag: '新增', text: '二周目开启' },
  { date: '2026-05-01', dateLabel: '2026.05.01', tag: '废弃', text: '删去大量冗余插件' },
  { date: '2026-04-19', dateLabel: '2026.04.19', tag: '优化', text: '更新服务端到稳定版本' },
  { date: '2026-04-19', dateLabel: '2026.04.19', tag: '新增', text: '添加插件 Toolstats' },
  { date: '2026-04-12', dateLabel: '2026.04.12', tag: '修复', text: '潜影贝农场失效' },
  { date: '2026-04-05', dateLabel: '2026.04.05', tag: '新增', text: '自动删除无用区块' },
];
