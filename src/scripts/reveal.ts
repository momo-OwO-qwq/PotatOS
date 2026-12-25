/**
 * reveal.ts
 * ============================================================
 * 滚动进入视口时的文字 / 面板显示动效：
 * - 只处理带 [data-reveal] 的元素；
 * - 首屏脚本会给 html 加 .has-reveal，在绘制前隐藏元素，避免闪烁；
 * - 进入视口后添加 .is-visible，由 CSS 完成淡入 + 轻微上移；
 * - 减少动态效果时不做任何隐藏。
 */
const elements = Array.from(
  document.querySelectorAll<HTMLElement>('[data-reveal]'),
);

// 标记脚本已执行，避免首屏脚本里的 3 秒兜底逻辑误把未滚动内容全部显示
document.documentElement.setAttribute('data-reveal-ready', '');

if (elements.length > 0) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (!reducedMotion.matches) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              return;
            }
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
      );

      elements.forEach((element) => observer.observe(element));
    } else {
      elements.forEach((element) => element.classList.add('is-visible'));
    }
  }
}
