/**
 * @generated-by AI: edenxpzhang
 * @generated-date 2026-05-12
 */

// 导出类型
export type {
  AnimationType,
  AnimationDirection,
  EasingType,
  RendererType,
  AnimationConfig,
  NLPrompt,
  IRenderer,
  IGenerator
} from './types';

// 导出渲染器
export { CSSRenderer } from './renderer/css-renderer';
export { RendererSelector, rendererSelector } from './renderer';

// 导出默认配置
export const DEFAULT_CONFIG = {
  duration: 500,
  easing: 'ease' as const,
  delay: 0,
  repeat: 1
};

/**
 * 快速创建动画配置
 */
export function createAnimationConfig(
  type: AnimationConfig['type'],
  overrides?: Partial<AnimationConfig>
): AnimationConfig {
  return {
    type,
    duration: DEFAULT_CONFIG.duration,
    easing: DEFAULT_CONFIG.easing,
    delay: DEFAULT_CONFIG.delay,
    repeat: DEFAULT_CONFIG.repeat,
    ...overrides
  };
}
