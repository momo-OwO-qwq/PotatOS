/**
 * 服务器相册数据
 * ------------------------------------------------------------
 * 图片为 5120×2160 原始截图，重命名后放在 public/gallery/<slug>.png。
 *
 * 维护提示：
 * - 新增截图时，把原图重命名为 <slug>.png 放到 public/gallery/；
 * - caption 与 alt 用来说明画面，date 用于底部信息；
 * - 修改顺序即修改轮播顺序。
 */
export interface GalleryItem {
  /** 稳定标识，用于 aria 与调试 */
  id: string;
  /** 主图路径（/gallery/<slug>.png） */
  src: string;
  /** 画面描述，供屏幕阅读器使用 */
  alt: string;
  /** 画面标题（底部显示） */
  caption: string;
  /** 拍摄日期（展示为 2026.07.13） */
  date: string;
  /** 是否已有可展示的图片；false 时首页显示占位画框 */
  ready: boolean;
}

export const gallery: readonly GalleryItem[] = [
  {
    id: 'main-city-panorama',
    src: '/gallery/main-city-panorama.png',
    alt: '主城全景鸟瞰：前景矗立着巨大的白色展臂天使雕像，远处樱花山丘上坐落着城堡与黑翼雕像，下方是古典建筑群、青山绿水与雪山。',
    caption: '主城 · 全景',
    date: '2026.12.26',
    ready: true,
  },
  {
    id: 'sakura-courtyard',
    src: '/gallery/sakura-courtyard.png',
    alt: '白墙灰瓦的古典院落俯瞰，庭院内种有绿树与竹林，摆放着木质桌椅、暖光灯笼，中央有一方荷花小池与花圃，四周被粉色樱花树环绕。',
    caption: '庭院 · 樱花小院',
    date: '2026.12.26',
    ready: true,
  },
  {
    id: 'gothic-cathedral',
    src: '/gallery/gothic-cathedral.png',
    alt: '高大宏伟的哥特式教堂内部，两侧石柱高耸林立，地面为深色反光方格砖，柱子间点缀着暖色灯笼，过道尽头是高耸的透光花窗与倾泻而下的圣光。',
    caption: '主城 · 大教堂',
    date: '2026.12.26',
    ready: true,
  },
  {
    id: 'lantern-vault',
    src: '/gallery/lantern-vault.png',
    alt: '温暖昏暗的木质储藏与展示长廊，一排排透明玻璃罩与展示框整齐排列，顶部悬挂着散发暖光的灯笼。',
    caption: '藏室 · 羊毛机',
    date: '2026.12.26',
    ready: true,
  },
  {
    id: 'cosmic-monolith',
    src: '/gallery/cosmic-monolith.png',
    alt: '宇宙星环背景下的浮空方形神殿，中央是由白色发光方块堆叠而成的明亮核心，四周垂落灯串与立柱，顶层平台被强光映照。',
    caption: '末地 · 小黑塔',
    date: '2026.12.26',
    ready: true,
  },
  {
    id: 'waterside-corridor',
    src: '/gallery/waterside-corridor.png',
    alt: '夜色中的水榭回廊，近处木柱与长椅旁挂满暖光灯笼，隔水望向灯火通明的白墙木构建筑、藤蔓与浮萍池塘。',
    caption: '水榭 · 夜泊回廊',
    date: '2026.12.26',
    ready: true,
  },
  {
    id: 'seraph-guardian',
    src: '/gallery/seraph-guardian.png',
    alt: '巨大的黑翼天使雕像近景，双手合十祈祷，头戴金环，周身环绕着垂直光柱粒子，俯瞰着广袤的绿色森林、河流与粉色樱花林。',
    caption: '守望 · 天使',
    date: '2026.12.26',
    ready: true,
  },
  {
    id: 'amethyst-spires',
    src: '/gallery/amethyst-spires.png',
    alt: '星空夜幕下的紫白发光尖塔建筑群，高耸的奇幻哥特式塔楼与城墙泛着紫白光芒，中央主塔顶端一道紫色信标光柱直冲云霄。',
    caption: '末地 · 中心城',
    date: '2026.12.26',
    ready: true,
  },
  {
    id: 'singularity-core',
    src: '/gallery/singularity-core.png',
    alt: '仰望悬浮于黑洞与明亮橙白吸积盘前的巨型螺旋发光核心，两侧垂落着黑色锁链柱与灯笼，光芒耀眼。',
    caption: '末地 · 小黑塔',
    date: '2026.12.26',
    ready: true,
  },
];
