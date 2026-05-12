/**
 * @generated-by AI: edenxpzhang
 * @generated-date 2026-05-12
 */

import React, { useState } from 'react';
import { Animator, AnimatorPresets } from '@ai-animator/react';
import type { AnimationConfig } from '@ai-animator/core';
import './App.css';

type AnimationType = 'fadeIn' | 'slideInLeft' | 'slideInRight' | 'bounce' | 'pulse';

const animationOptions: { key: AnimationType; label: string }[] = [
  { key: 'fadeIn', label: 'Fade In' },
  { key: 'slideInLeft', label: 'Slide In Left' },
  { key: 'slideInRight', label: 'Slide In Right' },
  { key: 'bounce', label: 'Bounce' },
  { key: 'pulse', label: 'Pulse' }
];

function App() {
  const [currentAnimation, setCurrentAnimation] = useState<AnimationType>('fadeIn');
  const [key, setKey] = useState(0);

  const getConfig = (): AnimationConfig => {
    switch (currentAnimation) {
      case 'fadeIn':
        return AnimatorPresets.fadeIn({ duration: 800 });
      case 'slideInLeft':
        return AnimatorPresets.slideInLeft({ duration: 800 });
      case 'slideInRight':
        return AnimatorPresets.slideInRight({ duration: 800 });
      case 'bounce':
        return AnimatorPresets.bounce({ duration: 1000 });
      case 'pulse':
        return AnimatorPresets.pulse({ duration: 600, repeat: 3 });
    }
  };

  const handlePlay = () => {
    setKey(prev => prev + 1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎨 AI Animator Demo</h1>
        <p>Select an animation and click "Play" to see it in action</p>
      </header>

      <div className="controls">
        <div className="button-group">
          {animationOptions.map(option => (
            <button
              key={option.key}
              className={`btn ${currentAnimation === option.key ? 'btn-active' : ''}`}
              onClick={() => setCurrentAnimation(option.key)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <button className="btn btn-play" onClick={handlePlay}>
          ▶ Play Animation
        </button>
      </div>

      <div className="animation-stage">
        <Animator key={key} config={getConfig()} autoPlay={false}>
          <div className="animated-box">
            <span className="box-icon">✨</span>
            <span className="box-text">{currentAnimation} Animation</span>
          </div>
        </Animator>
      </div>

      <footer className="app-footer">
        <p>Built with ❤️ using @ai-animator/react</p>
        <a href="https://github.com/edenxpzhang/ai-animator" target="_blank" rel="noopener noreferrer">
          ⭐ Star on GitHub
        </a>
      </footer>
    </div>
  );
}

export default App;
