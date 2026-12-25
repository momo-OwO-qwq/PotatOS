/**
 * 站点级常量
 * ------------------------------------------------------------
 * 服务器图标、OG 图、QQ 群等全局信息集中在这里：
 * 后续替换图标 / 域名 / 群号时，只需改这一处，组件与布局自动跟随。
 *
 * 注意：public/og-image.png、apple-touch-icon.png、favicon.ico、icon-32.png
 * 是由原始 icon.png 预生成的静态文件；替换 icon.png 后请一并重新生成它们。
 */
export const SITE = {
  /** 站点名称（品牌字） */
  name: 'PotatOS',
  /** 默认页面标题 */
  title: 'PotatOS — Minecraft Server',
  /** 默认页面描述（首页 / SEO / OG） */
  description:
    'PotatOS 是一个为生电与术力口打造的 Minecraft 服务器。欢迎加入，一起建造、探索和聊天嗷~',
  /** 统一图标路径：导航品牌、Hero、Favicon 都从这里取 */
  icon: '/icon.png',
  /** 32px Favicon（由 icon.png 最近邻缩小，保持像素锐利） */
  iconSmall: '/icon-32.png',
  /** 多尺寸 ICO，作为旧浏览器兜底 */
  favicon: '/favicon.ico',
  /** 桌面端 / iOS 图标 */
  appleTouchIcon: '/apple-touch-icon.png',
  /** OG / Twitter 分享图（1200×630） */
  ogImage: '/og-image.png',
  /** QQ 群号与加群链接 */
  qqGroup: '1034786629',
  qqGroupUrl: 'https://qm.qq.com/q/VZow8GrUS6',
  /** 项目 GitHub 仓库 */
  githubUrl: 'https://github.com/momo-OwO-qwq/PotatOS',
} as const;
