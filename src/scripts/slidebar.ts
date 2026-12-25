/**
 * slidebar.ts
 * ============================================================
 * 导航栏滑钮交互逻辑（原生 TypeScript，无框架依赖）
 *
 * 功能：
 * 1. 点击档位：滑钮以弹簧阻尼动画滑向目标档位，然后跳转到对应页面；
 * 2. 拖拽滑钮：pointerdown / pointermove / pointerup 统一鼠标与触屏，
 *    拖拽过程中实时切换最近档位并显示小字，松手后跳转到对应页面；
 * 3. 键盘：左右方向键切换，Home / End 跳到首尾；焦点移动到新档位后，
 *    按 Enter 激活链接即可跳转；
 * 4. 吸附：松手后使用弹簧阻尼（带轻微回弹）吸附到最近档位，
 *    吸附完成后隐藏档位下方小字；
 * 5. 反馈：滑钮材质统一稳定，只用位置、轻微缩放与主题色高光反馈档位切换。
 *
 * 数据来源：
 * - 档位列表由 NavSlidebar.astro 从 src/data/slots.ts 渲染为 <a> 链接，
 *   这里通过 data-index / data-accent / data-light / [data-slot-label] 读取。
 * - 弹簧参数来自 src/styles/tokens.css 的 --motion-spring-* 变量。
 */

/** 弹簧阻尼参数（对应 tokens.css 中的 CSS 变量） */
interface SpringConfig {
  stiffness: number;
  damping: number;
  mass: number;
}

/** 读取 CSS 数值变量，解析失败时使用回退值 */
function readNumber(styles: CSSStyleDeclaration, name: string, fallback: number): number {
  const value = Number.parseFloat(styles.getPropertyValue(name));
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

/** 将数值限制在 [min, max] 区间内 */
function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * 初始化单个导航栏实例。
 * 使用函数作用域保存状态，便于后续页面出现多个滑动条时互不干扰。
 */
function initSlidebar(root: HTMLElement): void {
  const track = root.querySelector<HTMLElement>('[data-track]');
  const knob = root.querySelector<HTMLElement>('[data-knob]');
  const slotButtons = Array.from(
    root.querySelectorAll<HTMLAnchorElement>('.slidebar__slot'),
  );
  const labels = Array.from(
    root.querySelectorAll<HTMLElement>('[data-slot-label]'),
  );

  // 缺少必要 DOM 时直接退出，避免后续空引用
  if (!track || !knob || slotButtons.length === 0) {
    return;
  }

  /** 弹簧参数：从 CSS Token 读取，保持样式与动效参数单一来源 */
  const rootStyles = getComputedStyle(root);
  const spring: SpringConfig = {
    stiffness: readNumber(rootStyles, '--motion-spring-stiffness', 320),
    damping: readNumber(rootStyles, '--motion-spring-damping', 28),
    mass: readNumber(rootStyles, '--motion-spring-mass', 1),
  };

  /** 是否开启“减少动态效果” */
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ── 布局状态 ──────────────────────────────────────────────
  let trackWidth = 0; // 轨道宽度（不含内边距）
  let slotWidth = 0; // 单个档位宽度
  /** 当前页面真正对应的档位：只在初始化时确定，拖拽预览不会改变它 */
  const pageIndex = clamp(
    Number.parseInt(root.dataset.activeIndex ?? '', 10) || 0,
    0,
    slotButtons.length - 1,
  );
  let activeIndex = pageIndex;

  // ── 运动状态 ──────────────────────────────────────────────
  let x = 0; // 滑钮中心相对轨道左侧的像素位置
  let v = 0; // 弹簧速度（px/s）
  let targetX = 0; // 当前弹簧目标位置
  let rafId = 0; // requestAnimationFrame 句柄，0 表示未运行
  let lastFrameTime = 0;
  let settled = true; // 是否已静止在目标位置

  // ── 拖拽状态 ──────────────────────────────────────────────
  let dragging = false;
  let grabOffset = 0; // 指针相对滑钮中心的水平偏移
  let lastLocalX = 0;
  let lastPointerTime = 0;
  let dragVelocity = 0; // 平滑后的拖拽速度（px/s）
  let previewIndex = activeIndex;

  /** 小字隐藏定时器：用于点击当前档位时的短暂提示 */
  let labelHideTimer: number | undefined;
  /** 滑钮高光脉冲定时器 */
  let knobPulseTimer: number | undefined;
  /** 页面跳转定时器：让点击 / 松手后的弹簧动画先走一小段 */
  let navigateTimer: number | undefined;

  // ── 位置与尺寸 ────────────────────────────────────────────

  /** 重新测量轨道与档位尺寸 */
  function measure(): void {
    trackWidth = track.clientWidth;
    slotWidth = trackWidth / slotButtons.length;
  }

  /** 档位中心位置（像素） */
  function centerFor(index: number): number {
    return (index + 0.5) * slotWidth;
  }

  /** 将滑钮位置限制在首尾档位中心之间 */
  function clampX(value: number): number {
    return clamp(value, slotWidth / 2, trackWidth - slotWidth / 2);
  }

  /** 根据当前位置求最近的档位索引 */
  function nearestIndex(value: number): number {
    const raw = Math.round(value / slotWidth - 0.5);
    return clamp(raw, 0, slotButtons.length - 1);
  }

  /** 应用位置：使用 transform 移动滑钮，避免触发布局重排 */
  function render(): void {
    knob.style.transform = `translate(-50%, -50%) translate3d(${x}px, 0, 0)`;
  }

  // ── 档位状态 ──────────────────────────────────────────────

  /** 更新当前档位（aria-current + data-active-index + 红石亮度） */
  function setCurrentIndex(index: number): void {
    activeIndex = index;
    root.dataset.activeIndex = String(index);
    slotButtons.forEach((button, i) => {
      if (i === index) {
        button.setAttribute('aria-current', 'page');
      } else {
        button.removeAttribute('aria-current');
      }
    });

    // 红石亮度映射：把当前档位的 light（0–15）同步给滑钮，
    // 只驱动底部高光的亮度 / 辉光，不改变滑钮材质。
    const light = Number.parseFloat(slotButtons[index]?.dataset.light ?? '15');
    knob.style.setProperty(
      '--slot-light',
      String(Number.isFinite(light) ? light : 15),
    );

    // 当前档位的 MC 染料主题色：驱动滑钮高光与辉光
    const accent = slotButtons[index]?.dataset.accent;
    if (accent) {
      knob.style.setProperty('--slot-accent', accent);
    }
  }

  /**
   * 档位切换的高光反馈：
   * 给滑钮加一个短暂的 is-switching 类，CSS 会把底部主题色高光拉长并加亮。
   * 不改变滑钮材质，只做一次轻量脉冲；减少动态效果时跳过。
   */
  function pulseKnob(): void {
    if (reducedMotion.matches) {
      return;
    }
    // 先移除再强制重排，确保连续切换时脉冲可以重新触发
    knob.classList.remove('is-switching');
    void knob.offsetWidth;
    knob.classList.add('is-switching');
    window.clearTimeout(knobPulseTimer);
    knobPulseTimer = window.setTimeout(() => {
      knob.classList.remove('is-switching');
    }, 320);
  }

  // ── 小字显示 ──────────────────────────────────────────────

  /** 在指定档位下方显示小字，同时隐藏其他档位的小字 */
  function showLabel(index: number): void {
    window.clearTimeout(labelHideTimer);
    labels.forEach((label, i) => {
      label.classList.toggle('is-visible', i === index);
    });
  }

  /** 隐藏所有档位小字 */
  function hideLabels(): void {
    window.clearTimeout(labelHideTimer);
    labels.forEach((label) => label.classList.remove('is-visible'));
  }

  // ── 弹簧动画 ──────────────────────────────────────────────

  function stopLoop(): void {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function startLoop(): void {
    if (rafId) {
      return;
    }
    lastFrameTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  /**
   * 每帧推进弹簧积分：
   * a = (-k * (x - target) - c * v) / m
   * 使用子步长积分（约 240Hz）保证不同刷新率下都稳定。
   */
  function tick(now: number): void {
    const dt = Math.min((now - lastFrameTime) / 1000, 1 / 30);
    lastFrameTime = now;

    if (!dragging) {
      const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
      const h = dt / steps;

      for (let i = 0; i < steps; i += 1) {
        const acceleration =
          (-spring.stiffness * (x - targetX) - spring.damping * v) / spring.mass;
        v += acceleration * h;
        x += v * h;
      }

      // 静止判定：位置与速度都足够小，直接吸附并结束动画
      if (Math.abs(x - targetX) < 0.05 && Math.abs(v) < 0.5) {
        x = targetX;
        v = 0;
        settled = true;
        render();
        stopLoop();
        // 松手吸附完成后隐藏小字
        hideLabels();
        return;
      }

      render();
    }

    rafId = requestAnimationFrame(tick);
  }

  // ── 档位提交 ──────────────────────────────────────────────

  /**
   * 提交目标档位：更新高亮，并以弹簧动画滑向目标中心。
   * @param index 目标档位索引
   * @param initialVelocity 松手时的初速度，用于自然衔接拖拽惯性
   */
  function commit(index: number, initialVelocity?: number): void {
    const clamped = clamp(index, 0, slotButtons.length - 1);
    setCurrentIndex(clamped);
    pulseKnob();
    showLabel(clamped);

    targetX = centerFor(clamped);
    // 未显式传入初速度时（如点击档位）沿用当前速度，衔接更顺滑
    const velocity = initialVelocity ?? v;
    const alreadyThere =
      Math.abs(x - targetX) < 0.1 && Math.abs(velocity) < 0.5;

    // 已在该档位：小字短暂停留后隐藏
    if (alreadyThere) {
      x = targetX;
      v = 0;
      settled = true;
      stopLoop();
      render();
      window.clearTimeout(labelHideTimer);
      labelHideTimer = window.setTimeout(hideLabels, 700);
      return;
    }

    // 减少动态效果：直接定位，不做弹簧动画
    if (reducedMotion.matches) {
      x = targetX;
      v = 0;
      settled = true;
      stopLoop();
      render();
      // 关闭动效时仍短暂展示小字，保证交互反馈不丢失
      window.clearTimeout(labelHideTimer);
      labelHideTimer = window.setTimeout(hideLabels, 700);
      return;
    }

    v = velocity;
    settled = false;
    startLoop();
  }

  // ── 点击档位 ──────────────────────────────────────────────

  function selectSlot(index: number): void {
    if (dragging) {
      return;
    }
    measure();
    commit(index);
  }

  /**
   * 跳转到指定档位的页面：
   * 不再等待滑钮先跑完一段弹簧动画——立即触发跨页 View Transition，
   * 滑钮通过 view-transition-name: nav-knob 在旧页/新页之间连续滑动，
   * 页面内容同时淡入淡出，切换过程与滑钮同步。
   * 使用 href 而不是硬编码路径，页面路由统一由 slots.ts 维护。
   */
  function navigateTo(index: number): void {
    const href = slotButtons[index]?.getAttribute('href');
    if (!href) {
      return;
    }
    // 记录滑钮移动方向：新页面据此让内容跟着横向滑动
    try {
      sessionStorage.setItem(
        'potatos-nav-direction',
        index > pageIndex ? 'right' : 'left',
      );
    } catch {
      // 隐私模式等场景无法写入时忽略，页面仍可正常跳转
    }
    window.clearTimeout(navigateTimer);
    navigateTimer = window.setTimeout(() => {
      window.location.assign(href);
    }, 0);
  }

  slotButtons.forEach((button, index) => {
    button.addEventListener('click', (event) => {
      // 保留浏览器原生行为：Ctrl / Cmd / Shift / Alt 点击在新标签页打开
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      event.preventDefault();
      if (dragging) {
        return;
      }

      const isCurrentPage = index === pageIndex;
      selectSlot(index);
      // 点击的是当前页面档位时只做滑动提示，不重复跳转
      if (!isCurrentPage) {
        navigateTo(index);
      }
    });
  });

  // ── 拖拽滑钮 ──────────────────────────────────────────────

  function handlePointerDown(event: PointerEvent): void {
    // 鼠标只响应左键；触屏与手写笔不限制 button
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }

    // 用户重新抓起滑钮时，取消之前待执行的页面跳转
    window.clearTimeout(navigateTimer);

    measure();
    const trackRect = track.getBoundingClientRect();
    const knobCenter = trackRect.left + x;

    // 记录抓取点相对滑钮中心的偏移，拖动时保持手感不跳变
    grabOffset = event.clientX - knobCenter;
    dragging = true;
    dragVelocity = 0;
    previewIndex = nearestIndex(x);
    lastLocalX = x;
    lastPointerTime = performance.now();

    // 中断正在进行的弹簧动画
    stopLoop();
    v = 0;

    knob.setPointerCapture(event.pointerId);
    knob.classList.add('is-dragging');
    showLabel(previewIndex);
  }

  function handlePointerMove(event: PointerEvent): void {
    if (!dragging) {
      return;
    }

    const trackRect = track.getBoundingClientRect();
    const nextX = clampX(event.clientX - trackRect.left - grabOffset);
    const now = performance.now();
    const dt = Math.max((now - lastPointerTime) / 1000, 0.001);

    // 平滑拖拽速度，松手时作为弹簧初速度
    const instantVelocity = (nextX - lastLocalX) / dt;
    dragVelocity = dragVelocity * 0.6 + instantVelocity * 0.4;

    x = nextX;
    lastLocalX = nextX;
    lastPointerTime = now;
    render();

    // 拖过档位边界时，实时切换高亮与小字
    const index = nearestIndex(x);
    if (index !== previewIndex) {
      previewIndex = index;
      setCurrentIndex(index);
      showLabel(index);
    }
  }

  function handlePointerUp(event: PointerEvent): void {
    if (!dragging) {
      return;
    }

    dragging = false;
    knob.classList.remove('is-dragging');
    if (knob.hasPointerCapture(event.pointerId)) {
      knob.releasePointerCapture(event.pointerId);
    }

    // 松手后吸附到最近档位，并带入拖拽惯性（限制最大初速度）
    const index = nearestIndex(x);
    const velocity =
      event.type === 'pointercancel' ? 0 : clamp(dragVelocity, -1400, 1400);
    commit(index, velocity);

    // 松手吸附到其他档位时跳转页面；拖回当前页面档位则不跳转
    if (index !== pageIndex) {
      navigateTo(index);
    }
  }

  knob.addEventListener('pointerdown', handlePointerDown);
  knob.addEventListener('pointermove', handlePointerMove);
  knob.addEventListener('pointerup', handlePointerUp);
  knob.addEventListener('pointercancel', handlePointerUp);

  // ── 键盘切换 ──────────────────────────────────────────────

  root.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }

    let next: number | null = null;
    switch (event.key) {
      case 'ArrowLeft':
        next = activeIndex - 1;
        break;
      case 'ArrowRight':
        next = activeIndex + 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = slotButtons.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    next = clamp(next, 0, slotButtons.length - 1);
    if (next === activeIndex) {
      return;
    }

    // 若焦点位于导航栏内，切换后把焦点移到新档位，便于连续键盘操作
    const focusInside = root.contains(document.activeElement);
    selectSlot(next);
    if (focusInside) {
      slotButtons[next]?.focus({ preventScroll: true });
    }
  });

  // ── 响应式：尺寸变化时重新定位到当前档位 ──────────────────

  const resizeObserver = new ResizeObserver(() => {
    if (dragging) {
      return;
    }
    measure();
    if (trackWidth <= 0) {
      return;
    }
    x = centerFor(activeIndex);
    targetX = x;
    v = 0;
    settled = true;
    stopLoop();
    render();
  });

  resizeObserver.observe(track);

  // 系统切换“减少动态效果”时，若正在动画则立即落位
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches && rafId) {
      stopLoop();
      x = targetX;
      v = 0;
      settled = true;
      render();
      hideLabels();
    }
  });

  // ── 初始化 ────────────────────────────────────────────────

  measure();

  // JS 接管位置后，将 left 归零，位置完全由 transform 控制
  knob.style.left = '0px';
  x = centerFor(activeIndex);
  targetX = x;
  render();
  setCurrentIndex(activeIndex);
  hideLabels();
}

// 页面中可能存在多个导航栏实例，逐个初始化
document
  .querySelectorAll<HTMLElement>('[data-slidebar]')
  .forEach((root) => initSlidebar(root));
