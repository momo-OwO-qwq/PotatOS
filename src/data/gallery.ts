/**
 * 服务器相册数据
 * ------------------------------------------------------------
 * 仓库目前不包含相册图片：ready 全部为 false，首页只显示空位。
 * 补高清图时，把图片放到 public/gallery/（960 / 1600 两个宽度），
 * 再把对应项的 ready 改为 true，GalleryCarousel.astro 会生成 srcset。
 *
 * 维护提示：
 * - 新增截图时，按「slug-960.jpg / slug-1600.jpg」命名；
 * - caption 与 alt 用来说明画面，date 用于底部信息；
 * - 修改顺序即修改轮播顺序。
 */
export interface GalleryItem {
  /** 稳定标识，用于 aria 与调试 */
  id: string;
  /** 1600px 主图（无脚本 / 默认 src） */
  src: string;
  /** 960 / 1600 两档 srcset */
  srcset: string;
  /** 画面描述，供屏幕阅读器使用 */
  alt: string;
  /** 画面标题（底部显示） */
  caption: string;
  /** 拍摄日期（展示为 2026.07.13） */
  date: string;
  /**
   * 是否已有可展示的高清图。
   * 目前全部为 false：首页只留图片空位，后续补高清图时把对应项改为 true。
   */
  ready: boolean;
}

export const gallery: readonly GalleryItem[] = [
  {
    id: 'sakura-castle',
    src: '/gallery/sakura-castle-1600.jpg',
    srcset:
      '/gallery/sakura-castle-960.jpg 960w, /gallery/sakura-castle-1600.jpg 1600w',
    alt: '樱花海中的白色尖顶城堡，远处立着一座石像',
    caption: '樱花海上的白塔',
    date: '2026.07.13',
    ready: false,
  },
  {
    id: 'friends',
    src: '/gallery/friends-1600.jpg',
    srcset: '/gallery/friends-960.jpg 960w, /gallery/friends-1600.jpg 1600w',
    alt: '几位玩家在樱花树下并肩合影',
    caption: '樱花树下的合影',
    date: '2026.07.13',
    ready: false,
  },
  {
    id: 'night-angel',
    src: '/gallery/night-angel-1600.jpg',
    srcset:
      '/gallery/night-angel-960.jpg 960w, /gallery/night-angel-1600.jpg 1600w',
    alt: '夜色中展开双翼、周身发光的雕像',
    caption: '夜色里的发光羽翼',
    date: '2026.06.28',
    ready: false,
  },
  {
    id: 'day-angel',
    src: '/gallery/day-angel-1600.jpg',
    srcset:
      '/gallery/day-angel-960.jpg 960w, /gallery/day-angel-1600.jpg 1600w',
    alt: '樱花山丘上展翅的石像，远处是河谷与森林',
    caption: '山丘上的守望者',
    date: '2026.06.27',
    ready: false,
  },
];
