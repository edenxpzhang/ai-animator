/**
 * @generated-by AI: edenxpzhang
 * @generated-date 2026-05-12
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import type { AnimationConfig, AnimationType, EasingType, AnimationDirection } from '@ai-animator/core';
import { rendererSelector } from '@ai-animator/core';

export interface AnimatorProps {
  /**
   * 动画配置
   */
  config: AnimationConfig;
  
  /**
   * 是否自动播放
   * @default true
   */
  autoPlay?: boolean;
  
  /**
   * 子元素
   */
  children: React.ReactNode;
  
  /**
   * 动画开始回调
   */
  onStart?: () => void;
  
  /**
   * 动画结束回调
   */
  onEnd?: () => void;
  
  /**
   * 自定义 className
   */
  className?: string;
  
  /**
   * 自定义样式
   */
  style?: React.CSSProperties;
}

/**
 * Animator 组件 - 为子元素添加动画效果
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
  const [isPaused, setIsPaused] = useState(false);

  /**
   * 播放动画
   */
  const play = useCallback(async () => {
    if (!elementRef.current || isPlaying) return;

    setIsPlaying(true);
    onStart?.();

    try {
      await rendererSelector.render(config, elementRef.current);
      onEnd?.();
    } catch (error) {
      console.error('Animation error:', error);
    } finally {
      setIsPlaying(false);
      setIsPaused(false);
    }
  }, [config, isPlaying, onStart, onEnd]);

  /**
   * 停止动画
   */
  const stop = useCallback(() => {
    if (!elementRef.current) return;
    rendererSelector.get('css')?.stop(elementRef.current);
    setIsPlaying(false);
    setIsPaused(false);
  }, []);

  /**
   * 暂停动画
   */
  const pause = useCallback(() => {
    if (!elementRef.current || !isPlaying) return;
    rendererSelector.get('css')?.pause(elementRef.current);
    setIsPaused(true);
  }, [isPlaying]);

  /**
   * 恢复动画
   */
  const resume = useCallback(() => {
    if (!elementRef.current || !isPaused) return;
    rendererSelector.get('css')?.resume(elementRef.current);
    setIsPaused(false);
  }, [isPaused]);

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
 * 快速创建动画配置的工厂函数
 */
export function createAnimatorConfig(
  type: AnimationType,
  overrides?: Partial<AnimationConfig>
): AnimationConfig {
  return {
    type,
    duration: 500,
    easing: 'ease' as EasingType,
    delay: 0,
    repeat: 1,
    ...overrides
  };
}

/**
 * 预设动画配置
 */
export const AnimatorPresets = {
  /**
   * 淡入
   */
  fadeIn: (overrides?: Partial<AnimationConfig>): AnimationConfig => 
    createAnimatorConfig('fade', { opacity: [0, 1], ...overrides }),
  
  /**
   * 淡出
   */
  fadeOut: (overrides?: Partial<AnimationConfig>): AnimationConfig => 
    createAnimatorConfig('fade', { opacity: [1, 0], ...overrides }),
  
  /**
   * 从左侧滑入
   */
  slideInLeft: (overrides?: Partial<AnimationConfig>): AnimationConfig => 
    createAnimatorConfig('slide', { direction: 'left' as AnimationDirection, ...overrides }),
  
  /**
   * 从右侧滑入
   */
  slideInRight: (overrides?: Partial<AnimationConfig>): AnimationConfig => 
    createAnimatorConfig('slide', { direction: 'right' as AnimationDirection, ...overrides }),
  
  /**
   * 弹跳
   */
  bounce: (overrides?: Partial<AnimationConfig>): AnimationConfig => 
    createAnimatorConfig('bounce', { ...overrides }),
  
  /**
   * 脉冲
   */
  pulse: (overrides?: Partial<AnimationConfig>): AnimationConfig => 
    createAnimatorConfig('pulse', { ...overrides })
};
