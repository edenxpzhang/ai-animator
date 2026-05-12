/**
 * @generated-by AI: edenxpzhang
 * @generated-date 2026-05-12
 */

import type { AnimationConfig, IRenderer } from '../types';

/**
 * CSS 动画渲染器
 * 适用于简单动画，性能最优
 */
export class CSSRenderer implements IRenderer {
  type = 'css' as const;

  /**
   * 生成 CSS 动画名称
   */
  private generateAnimationName(config: AnimationConfig): string {
    return `ai-anim-${config.type}-${Date.now()}`;
  }

  /**
   * 生成 CSS Keyframes
   */
  private generateKeyframes(config: AnimationConfig): string {
    const { type, direction, opacity, distance, scale, rotate } = config;

    let keyframes = '';

    switch (type) {
      case 'fade':
        const [fromOpacity, toOpacity] = opacity || [0, 1];
        keyframes = `
          @keyframes ${this.generateAnimationName(config)} {
            from { opacity: ${fromOpacity}; }
            to { opacity: ${toOpacity}; }
          }
        `;
        break;

      case 'slide':
        const slideDistance = distance || 100;
        const fromTranslate = this.getTranslateValue(direction || 'left', slideDistance);
        keyframes = `
          @keyframes ${this.generateAnimationName(config)} {
            from { transform: translate(${fromTranslate.x}px, ${fromTranslate.y}px); opacity: 0; }
            to { transform: translate(0, 0); opacity: 1; }
          }
        `;
        break;

      case 'scale':
        const [fromScale, toScale] = scale || [0, 1];
        keyframes = `
          @keyframes ${this.generateAnimationName(config)} {
            from { transform: scale(${fromScale}); }
            to { transform: scale(${toScale}); }
          }
        `;
        break;

      case 'rotate':
        const rotateDeg = rotate || 360;
        keyframes = `
          @keyframes ${this.generateAnimationName(config)} {
            from { transform: rotate(0deg); }
            to { transform: rotate(${rotateDeg}deg); }
          }
        `;
        break;

      case 'bounce':
        keyframes = `
          @keyframes ${this.generateAnimationName(config)} {
            0%, 100% { transform: translateY(0); }
            25% { transform: translateY(-30px); }
            50% { transform: translateY(0); }
            75% { transform: translateY(-15px); }
          }
        `;
        break;

      case 'shake':
        keyframes = `
          @keyframes ${this.generateAnimationName(config)} {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
            20%, 40%, 60%, 80% { transform: translateX(10px); }
          }
        `;
        break;

      case 'float':
        keyframes = `
          @keyframes ${this.generateAnimationName(config)} {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
        `;
        break;

      case 'pulse':
        keyframes = `
          @keyframes ${this.generateAnimationName(config)} {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
          }
        `;
        break;
    }

    return keyframes;
  }

  /**
   * 获取平移值
   */
  private getTranslateValue(
    direction: string, 
    distance: number
  ): { x: number; y: number } {
    switch (direction) {
      case 'left':   return { x: -distance, y: 0 };
      case 'right':  return { x: distance, y: 0 };
      case 'top':    return { x: 0, y: -distance };
      case 'bottom': return { x: 0, y: distance };
      default:       return { x: -distance, y: 0 };
    }
  }

  /**
   * 注入 CSS 到页面
   */
  private injectCSS(css: string): void {
    const styleId = 'ai-animator-styles';
    let styleEl = document.getElementById(styleId) as HTMLStyleElement;

    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }

    styleEl.textContent += css;
  }

  /**
   * 渲染动画
   */
  async render(config: AnimationConfig, element: HTMLElement): Promise<void> {
    const animationName = this.generateAnimationName(config);
    const keyframes = this.generateKeyframes(config);
    
    // 注入 CSS
    this.injectCSS(keyframes);

    // 应用动画
    const easing = config.easing || 'ease';
    const delay = config.delay || 0;
    const repeat = config.repeat === -1 ? 'infinite' : config.repeat || 1;

    element.style.animation = `
      ${animationName} ${config.duration}ms ${easing} ${delay}ms ${repeat}
    `;

    // 返回 Promise，动画结束后 resolve
    return new Promise((resolve) => {
      const onEnd = () => {
        element.removeEventListener('animationend', onEnd);
        resolve();
      };
      element.addEventListener('animationend', onEnd);
    });
  }

  /**
   * 停止动画
   */
  stop(element: HTMLElement): void {
    element.style.animation = 'none';
  }

  /**
   * 暂停动画
   */
  pause(element: HTMLElement): void {
    element.style.animationPlayState = 'paused';
  }

  /**
   * 恢复动画
   */
  resume(element: HTMLElement): void {
    element.style.animationPlayState = 'running';
  }
}
