/**
 * @generated-by AI: edenxpzhang
 * @generated-date 2026-05-12
 */

export { CSSRenderer } from './css-renderer';
// export { CanvasRenderer } from './canvas-renderer';
// export { WebGLRenderer } from './webgl-renderer';

import type { AnimationConfig, RendererType, IRenderer } from '../types';
import { CSSRenderer } from './css-renderer';

/**
 * 智能渲染器选择器
 * 根据动画配置自动选择最优渲染器
 */
export class RendererSelector {
  private renderers: Map<RendererType, IRenderer> = new Map();

  constructor() {
    // 注册默认渲染器
    this.register('css', new CSSRenderer());
    // this.register('canvas', new CanvasRenderer());
    // this.register('webgl', new WebGLRenderer());
  }

  /**
   * 注册渲染器
   */
  register(type: RendererType, renderer: IRenderer): void {
    this.renderers.set(type, renderer);
  }

  /**
   * 智能选择渲染器
   * 规则：
   * 1. 简单动画 → CSS（性能最优）
   * 2. 大量元素 → Canvas（性能更好）
   * 3. 3D 效果 → WebGL
   */
  select(config: AnimationConfig): RendererType {
    // 如果指定了渲染器，直接使用
    if (config.elements && config.elements > 100) {
      return 'canvas';
    }

    if (config.has3D) {
      return 'webgl';
    }

    // 默认使用 CSS
    return 'css';
  }

  /**
   * 获取渲染器实例
   */
  get(type: RendererType): IRenderer | undefined {
    return this.renderers.get(type);
  }

  /**
   * 渲染动画（自动选择渲染器）
   */
  async render(config: AnimationConfig, element: HTMLElement): Promise<void> {
    const rendererType = this.select(config);
    const renderer = this.get(rendererType);

    if (!renderer) {
      throw new Error(`Renderer ${rendererType} not found`);
    }

    return renderer.render(config, element);
  }
}

// 导出默认实例
export const rendererSelector = new RendererSelector();
