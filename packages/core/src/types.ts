/**
 * @generated-by AI: edenxpzhang
 * @generated-date 2026-05-12
 */

// 动画类型
export type AnimationType = 
  | 'fade'      // 淡入淡出
  | 'slide'     // 滑动
  | 'scale'     // 缩放
  | 'rotate'    // 旋转
  | 'bounce'    // 弹跳
  | 'shake'     // 抖动
  | 'float'     // 漂浮
  | 'pulse';    // 脉冲

// 动画方向
export type AnimationDirection = 
  | 'left' 
  | 'right' 
  | 'top' 
  | 'bottom' 
  | 'center';

// 缓动函数
export type EasingType = 
  | 'linear'
  | 'ease'
  | 'ease-in'
  | 'ease-out'
  | 'ease-in-out'
  | `cubic-bezier(${number}, ${number}, ${number}, ${number})`;

// 渲染器类型
export type RendererType = 'css' | 'canvas' | 'webgl';

// 动画配置
export interface AnimationConfig {
  type: AnimationType;
  direction?: AnimationDirection;
  easing?: EasingType;
  duration: number;        // ms
  delay?: number;          // ms
  repeat?: number;         // -1 表示无限循环
  opacity?: [number, number];  // [起始, 结束]
  distance?: number;       // 移动距离 px
  scale?: [number, number];    // [起始, 结束]
  rotate?: number;         // 旋转角度
  complexity?: number;     // 0-1，复杂度评分
  elements?: number;       // 元素数量
  has3D?: boolean;         // 是否包含 3D 效果
}

// 自然语言输入
export interface NLPrompt {
  text: string;
  context?: Record<string, unknown>;
}

// 渲染器接口
export interface IRenderer {
  type: RendererType;
  render(config: AnimationConfig, element: HTMLElement): Promise<void>;
  stop(element: HTMLElement): void;
  pause(element: HTMLElement): void;
  resume(element: HTMLElement): void;
}

// 生成器接口
export interface IGenerator {
  generate(prompt: NLPrompt): Promise<AnimationConfig>;
  optimize(config: AnimationConfig): AnimationConfig;
}
