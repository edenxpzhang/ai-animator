/**
 * @generated-by AI: edenxpzhang
 * @generated-date 2026-05-12
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';

// 动画类型
export type AnimationType = 
  | 'fade'
  | 'slide'
  | 'scale'
  | 'rotate'
  | 'bounce'
  | 'shake'
  | 'float'
  | 'pulse';

// 动画方向
export type AnimationDirection = 'left' | 'right' | 'top' | 'bottom' | 'center';

// 动画配置
export interface AnimationConfig {
  type: AnimationType;
  direction?: AnimationDirection;
  duration: number;
  delay?: number;
  repeat?: number;
  distance?: number;
  scale?: [number, number];
}

// 组件 Props
export interface AnimatorProps {
  config: AnimationConfig;
  autoPlay?: boolean;
  children: React.ReactNode;
  onStart?: () => void;
  onEnd?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * 生成 CSS 动画名称
 */
function generateAnimationName(config: AnimationConfig): string {
  return `ai-anim-${config.type}-${Date.now()}`;
}

/**
 * 生成 CSS Keyframes
 */
function generateKeyframes(config: AnimationConfig): string {
  const { type, direction, distance = 100, scale = [0, 1] } = config;

  let keyframes = '';

  switch (type) {
    case 'fade':
      keyframes = `
        @keyframes ${generateAnimationName(config)} {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `;
      break;

    case 'slide':
      const fromTranslate = getTranslateValue(direction || 'left', distance);
      keyframes = `
        @keyframes ${generateAnimationName(config)} {
          from { transform: translate(${fromTranslate.x}px, ${fromTranslate.y}px); opacity: 0; }
          to { transform: translate(0, 0); opacity: 1; }
        }
      `;
      break;

    case 'scale':
      keyframes = `
        @keyframes ${generateAnimationName(config)} {
          from { transform: scale(${scale[0]}); }
          to { transform: scale(scale[1]); }
        }
      `;
      break;

    case 'bounce':
      keyframes = `
        @keyframes ${generateAnimationName(config)} {
          0%, 100% { transform: translateY(0); }
          25% { transform: translateY(-30px); }
          50% { transform: translateY(0); }
          75% { transform: translateY(-15px); }
        }
      `;
      break;

    case 'pulse':
      keyframes = `
        @keyframes ${generateAnimationName(config)} {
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
function getTranslateValue(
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
function injectCSS(css: string): void {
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
 * Animator 组件
 */
export const Animator: React.FC<AnimatorProps> = ({
  config,
  autoPlay = true,
  children,
  onStart,
  onEnd,
  className,
  style
}) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  /**
   * 播放动画
   */
  const play = useCallback(async () => {
    if (!elementRef.current || isPlaying) return;

    setIsPlaying(true);
    onStart?.();

    const animationName = generateAnimationName(config);
    const keyframes = generateKeyframes(config);
    
    // 注入 CSS
    injectCSS(keyframes);

    // 应用动画
    const delay = config.delay || 0;
    const repeat = config.repeat === -1 ? 'infinite' : config.repeat || 1;

    elementRef.current.style.animation = `
      ${animationName} ${config.duration}ms ease ${delay}ms ${repeat}
    `;

    // 动画结束后清理
    const handleEnd = () => {
      setIsPlaying(false);
      onEnd?.();
    };

    elementRef.current.addEventListener('animationend', handleEnd, { once: true });
  }, [config, isPlaying, onStart, onEnd]);

  // 自动播放
  useEffect(() => {
    if (autoPlay) {
      play();
    }
  }, [autoPlay, play]);

  return (
    <div
      ref={elementRef}
      className={className}
      style={style}
      data-animator="true"
    >
      {children}
    </div>
  );
};

/**
 * 预设动画配置
 */
export const AnimatorPresets = {
  fadeIn: (overrides?: Partial<AnimationConfig>): AnimationConfig => ({
    type: 'fade',
    duration: 500,
    ...overrides
  }),
  
  slideInLeft: (overrides?: Partial<AnimationConfig>): AnimationConfig => ({
    type: 'slide',
    direction: 'left',
    duration: 800,
    distance: 100,
    ...overrides
  }),
  
  bounce: (overrides?: Partial<AnimationConfig>): AnimationConfig => ({
    type: 'bounce',
    duration: 1000,
    ...overrides
  }),
  
  pulse: (overrides?: Partial<AnimationConfig>): AnimationConfig => ({
    type: 'pulse',
    duration: 600,
    repeat: 3,
    ...overrides
  })
};
