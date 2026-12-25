/**
 * tilt.ts
 * ============================================================
 * 首页服务器 logo 的轻微鼠标倾斜：
 * - 指针在 [data-tilt] 元素内移动时，写入 --tilt-x / --tilt-y（-1 ~ 1）；
 * - CSS 用 perspective + rotateX / rotateY 做很小的角度变化；
 * - 仅在精确指针、未开启“减少动态效果”时生效。
 */
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((element) => {
  element.addEventListener(
    'pointermove',
    (event) => {
      if (!finePointer.matches || reducedMotion.matches) {
        return;
      }
      const rect = element.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      element.style.setProperty('--tilt-x', x.toFixed(3));
      element.style.setProperty('--tilt-y', y.toFixed(3));
    },
    { passive: true },
  );

  const reset = (): void => {
    element.style.removeProperty('--tilt-x');
    element.style.removeProperty('--tilt-y');
  };

  element.addEventListener('pointerleave', reset);
  element.addEventListener('pointercancel', reset);
});
