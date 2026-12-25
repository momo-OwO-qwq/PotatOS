/**
 * gallery.ts
 * ============================================================
 * 首页「服务器相册」轮播逻辑（原生 TypeScript，无框架依赖）
 *
 * 功能：
 * 1. 逐张切换：淡入 + 轻微缩放由 CSS 过渡完成；
 * 2. 自动轮播：每 6 秒前进一张；
 * 3. 手动切换：左右按钮、底部指示点；
 * 4. 键盘：左右方向键（焦点在相册内时）；
 * 5. 暂停策略：悬停 / 聚焦 / 页面不可见时暂停；减少动态效果时不自动播放。
 *
 * DOM 接口：
 * - [data-gallery]           相册根节点
 * - [data-gallery-slide]     每张画面（带 data-caption / data-date）
 * - [data-gallery-dot]       底部指示点
 * - [data-gallery-prev/next] 左右按钮
 * - [data-gallery-caption/date/current] 底部信息
 */
const AUTOPLAY_MS = 6000;

function initGallery(root: HTMLElement): void {
  const slides = Array.from(
    root.querySelectorAll<HTMLElement>('[data-gallery-slide]'),
  );
  if (slides.length === 0) {
    return;
  }

  const dots = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-gallery-dot]'),
  );
  const prev = root.querySelector<HTMLButtonElement>('[data-gallery-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-gallery-next]');
  const caption = root.querySelector<HTMLElement>('[data-gallery-caption]');
  const date = root.querySelector<HTMLElement>('[data-gallery-date]');
  const current = root.querySelector<HTMLElement>('[data-gallery-current]');

  const captions = slides.map((slide) => slide.dataset.caption ?? '');
  const dates = slides.map((slide) => slide.dataset.date ?? '');
  const total = slides.length;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let timer: number | undefined;
  let paused = false;

  /** 停止自动播放定时器 */
  function stopTimer(): void {
    if (timer !== undefined) {
      window.clearInterval(timer);
      timer = undefined;
    }
  }

  /** 启动自动播放：减少动态效果 / 已暂停 / 只有一张时不启动 */
  function startTimer(): void {
    stopTimer();
    if (paused || reducedMotion.matches || total < 2) {
      return;
    }
    timer = window.setInterval(() => {
      show(index + 1);
    }, AUTOPLAY_MS);
  }

  /** 显示指定索引的画面（循环） */
  function show(nextIndex: number, userInitiated = false): void {
    index = ((nextIndex % total) + total) % total;
    root.dataset.galleryIndex = String(index);

    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
    });

    dots.forEach((dot, i) => {
      if (i === index) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });

    if (caption) {
      caption.textContent = captions[index] ?? '';
    }
    if (date) {
      date.textContent = dates[index] ?? '';
    }
    if (current) {
      current.textContent = String(index + 1).padStart(2, '0');
    }

    // 用户手动切换后重新计时，避免刚点完就自动跳走
    if (userInitiated) {
      startTimer();
    }
  }

  // ── 手动切换 ──────────────────────────────────────────────
  prev?.addEventListener('click', () => show(index - 1, true));
  next?.addEventListener('click', () => show(index + 1, true));
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => show(i, true));
  });

  // ── 键盘切换（焦点在相册内时） ────────────────────────────
  root.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(index - 1, true);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + 1, true);
    }
  });

  // ── 暂停策略 ──────────────────────────────────────────────
  root.addEventListener('pointerenter', () => {
    paused = true;
    stopTimer();
  });

  root.addEventListener('pointerleave', () => {
    paused = false;
    startTimer();
  });

  root.addEventListener('focusin', () => {
    paused = true;
    stopTimer();
  });

  root.addEventListener('focusout', (event) => {
    const related = event.relatedTarget as Node | null;
    if (related && root.contains(related)) {
      return;
    }
    paused = false;
    startTimer();
  });

  // 页面切到后台时暂停，回来再恢复
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopTimer();
    } else if (!paused) {
      startTimer();
    }
  });

  // 系统“减少动态效果”设置变化时同步自动播放状态
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      stopTimer();
    } else if (!paused) {
      startTimer();
    }
  });

  // ── 初始化 ────────────────────────────────────────────────
  show(0);
  startTimer();
}

// 页面中可能存在多个相册实例，逐个初始化
document
  .querySelectorAll<HTMLElement>('[data-gallery]')
  .forEach((root) => initGallery(root));
