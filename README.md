# 🎨 AI Animator

[![npm version](https://badge.fury.io/js/@ai-animator%2Freact.svg)](https://www.npmjs.com/package/@ai-animator/react)
[![GitHub stars](https://img.shields.io/github/stars/edenxpzhang/ai-animator?style=social)](https://github.com/edenxpzhang/ai-animator)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**AI-powered animation library for React** - Create stunning animations with natural language or simple configs.

> 🚧 **Work in Progress** - This project is under active development. Phase 1 (MVP) is coming soon!

---

## ✨ Features

- 🤖 **AI-Powered** (Coming in Phase 2) - Generate animations from natural language descriptions
- 🎯 **Zero Config** - Sensible defaults, works out of the box
- 🚀 **Smart Rendering** - Automatically selects the best renderer (CSS/Canvas/WebGL)
- 📦 **Lightweight** - Only includes what you need
- 🎨 **Preset Animations** - 10+ built-in animation presets
- 🔧 **TypeScript** - Full type support
- ⚛️ **React 18+** - Hooks-based API

---

## 📦 Installation

```bash
# Using npm
npm install @ai-animator/react

# Using yarn
yarn add @ai-animator/react

# Using pnpm
pnpm add @ai-animator/react
```

---

## 🚀 Quick Start

### Basic Usage

```tsx
import { Animator, AnimatorPresets } from '@ai-animator/react';

function App() {
  return (
    <Animator config={AnimatorPresets.fadeIn()}>
      <div className="card">
        Hello, AI Animator!
      </div>
    </Animator>
  );
}
```

### With Custom Config

```tsx
import { Animator } from '@ai-animator/react';
import type { AnimationConfig } from '@ai-animator/core';

const config: AnimationConfig = {
  type: 'slide',
  direction: 'left',
  duration: 800,
  easing: 'ease-out',
  repeat: 1
};

function App() {
  return (
    <Animator config={config}>
      <div>Slide from left</div>
    </Animator>
  );
}
```

---

## 🎨 Animation Presets

| Preset | Description |
|--------|-------------|
| `fadeIn()` | Fade in |
| `fadeOut()` | Fade out |
| `slideInLeft()` | Slide in from left |
| `slideInRight()` | Slide in from right |
| `bounce()` | Bounce effect |
| `pulse()` | Pulse effect |

---

## 🗺️ Roadmap

### Phase 1: MVP (Current) 🎯
- [x] Core rendering engine
- [x] CSS animation renderer
- [x] React component wrapper
- [ ] 10+ animation presets
- [ ] Documentation site

### Phase 2: AI Integration 🤖
- [ ] OpenAI API integration
- [ ] Natural language → AnimationConfig
- [ ] Real-time preview editor
- [ ] Animation code generator

### Phase 3: Ecosystem 🌐
- [ ] Figma plugin
- [ ] CLI tool
- [ ] Vue components
- [ ] Community template marketplace

---

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

---

## 📄 License

[MIT License](LICENSE) - see LICENSE file for details

---

## ⭐ Show Your Support

Give a ⭐️ if this project helped you!

---

## 🔗 Links

- [Documentation](https://github.com/edenxpzhang/ai-animator/wiki)
- [Issue Tracker](https://github.com/edenxpzhang/ai-animator/issues)
- [Discussions](https://github.com/edenxpzhang/ai-animator/discussions)

---

**Made with ❤️ by [edenxpzhang](https://github.com/edenxpzhang)**
