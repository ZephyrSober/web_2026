<script setup>
import { computed, ref } from "vue";

const models = [
  {
    name: "HyperMind X1",
    tag: "旗舰模型",
    intro: "面向复杂任务的全能 AI 中枢，兼顾推理、生成与跨模态理解，适合作为产品首页的主打模型。",
    short: "全场景旗舰模型，适合高强度生产环境。",
    stats: [
      { value: "128K", label: "上下文窗口" },
      { value: "0.7s", label: "平均首字响应" },
      { value: "92%", label: "复杂任务完成率" }
    ],
    floats: [
      { value: "4 in 1", label: "文本 / 图像 / 代码 / 语音" },
      { value: "Pro", label: "企业级推理核心" },
      { value: "24/7", label: "稳定在线服务" }
    ],
    colors: {
      a: "#ff8d3a",
      b: "#ffd9bf",
      c: "#ffffff"
    }
  },
  {
    name: "VisionFlow V2",
    tag: "视觉模型",
    intro: "更擅长图像理解、海报生成与视觉问答，适合内容设计、商品图优化与图像审核场景。",
    short: "面向创意与图像工作的高性能视觉 AI。",
    stats: [
      { value: "8K", label: "视觉输入分辨率" },
      { value: "36%", label: "出图速度提升" },
      { value: "95%", label: "版式理解准确率" }
    ],
    floats: [
      { value: "Vision", label: "图像洞察与生成" },
      { value: "HDR", label: "高精细画面表现" },
      { value: "Studio", label: "内容创作工作流" }
    ],
    colors: {
      a: "#ff6f61",
      b: "#ffd1d1",
      c: "#fffdfd"
    }
  },
  {
    name: "CodePilot R",
    tag: "代码模型",
    intro: "为工程团队设计的代码助手，擅长生成模块、重构逻辑、解释仓库结构和修复常见问题。",
    short: "更懂代码上下文，也更适合协作开发。",
    stats: [
      { value: "78%", label: "重复编码减少" },
      { value: "54%", label: "排障效率提升" },
      { value: "120+", label: "支持主流语言" }
    ],
    floats: [
      { value: "Refactor", label: "结构化代码优化" },
      { value: "Review", label: "问题定位与解释" },
      { value: "CI Ready", label: "接入研发流程" }
    ],
    colors: {
      a: "#ff9c2a",
      b: "#ffe8c6",
      c: "#fffefb"
    }
  },
  {
    name: "VoiceWave Air",
    tag: "语音模型",
    intro: "低延迟语音交互引擎，覆盖实时对话、语音总结、播报生成和客服场景，适用于设备端与服务端。",
    short: "为实时沟通而生的轻量语音智能。",
    stats: [
      { value: "180ms", label: "端到端语音延迟" },
      { value: "32", label: "支持语言数量" },
      { value: "97%", label: "语音转写准确率" }
    ],
    floats: [
      { value: "Live", label: "实时对话模式" },
      { value: "Clear", label: "降噪与语义纠错" },
      { value: "Edge", label: "适配边缘设备" }
    ],
    colors: {
      a: "#ff7a45",
      b: "#ffe1d2",
      c: "#fffaf7"
    }
  }
];

const features = [
  {
    title: "极简视觉",
    description: "借鉴消费电子官网的布局逻辑，让用户先看到产品，再快速理解它能做什么。"
  },
  {
    title: "主图驱动",
    description: "主视觉承载产品气质，切换模型时同步更新色彩、亮点与参数内容，形成更强的品牌记忆。"
  },
  {
    title: "侧边切换",
    description: "左侧集中呈现模型名称与定位，适合作为模型矩阵、版本差异和能力对比的统一入口。"
  },
  {
    title: "移动适配",
    description: "小屏下侧边栏会折叠为顶部模型列表，依旧保留切换体验，同时保持主视觉完整。"
  }
];

const activeIndex = ref(0);

const currentModel = computed(() => models[activeIndex.value]);
const heroStyle = computed(() => ({
  "--hero-a": currentModel.value.colors.a,
  "--hero-b": currentModel.value.colors.b,
  "--hero-c": currentModel.value.colors.c
}));

function selectModel(index) {
  activeIndex.value = index;
}
</script>

<template>
  <div class="layout" :style="heroStyle">
    <aside class="sidebar">
      <div>
        <div class="brand">
          <div class="brand-mark">AI</div>
          <div class="brand-copy">
            <strong>MiX AI Studio</strong>
            <span>智能模型产品矩阵</span>
          </div>
        </div>

        <p class="sidebar-title" id="models">AI Models</p>
        <div class="model-list">
          <button
            v-for="(model, index) in models"
            :key="model.name"
            type="button"
            class="model-btn"
            :class="{ active: index === activeIndex }"
            @click="selectModel(index)"
          >
            <strong>{{ model.name }}</strong>
            <span>{{ model.short }}</span>
          </button>
        </div>
      </div>

      <div class="sidebar-foot">
        <p>以产品为中心的 AI 展示首页。左侧快速切换模型，右侧同步更新主视觉、亮点和核心参数。</p>
        <a href="#hero">查看主视觉</a>
      </div>
    </aside>

    <main class="content">
      <div class="topbar">
        <nav class="topbar-nav">
          <a href="#hero">首页</a>
          <a href="#features">能力亮点</a>
          <a href="#models">模型矩阵</a>
        </nav>
        <div class="topbar-meta">
          <a href="#">企业方案</a>
          <a class="buy-btn" href="./login.html">立即体验</a>
        </div>
      </div>

      <section class="hero" id="hero">
        <div class="hero-copy">
          <div class="eyebrow">{{ currentModel.tag }}</div>
          <h1>{{ currentModel.name }}</h1>
          <p>{{ currentModel.intro }}</p>

          <div class="hero-actions">
            <a class="primary" href="./login.html">立即试用</a>
            <a class="secondary" href="#features">查看详情</a>
          </div>

          <div class="stats">
            <div v-for="item in currentModel.stats" :key="item.label" class="stat-card">
              <strong>{{ item.value }}</strong>
              <span>{{ item.label }}</span>
            </div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-stage">
            <div class="hero-ring"></div>
            <div class="hero-device"></div>

            <div class="float-card card-top">
              <strong>{{ currentModel.floats[0].value }}</strong>
              <span>{{ currentModel.floats[0].label }}</span>
            </div>

            <div class="float-card card-mid">
              <strong>{{ currentModel.floats[1].value }}</strong>
              <span>{{ currentModel.floats[1].label }}</span>
            </div>

            <div class="float-card card-low">
              <strong>{{ currentModel.floats[2].value }}</strong>
              <span>{{ currentModel.floats[2].label }}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="feature-strip" id="features">
        <article v-for="feature in features" :key="feature.title" class="feature-card">
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.description }}</p>
        </article>
      </section>
    </main>
  </div>
</template>

<style scoped>
:global(:root) {
  --bg: #f5f5f7;
  --surface: rgba(255, 255, 255, 0.88);
  --surface-strong: #ffffff;
  --text: #111111;
  --muted: #6f6f73;
  --line: rgba(17, 17, 17, 0.08);
  --accent: #ff6900;
  --accent-soft: rgba(255, 105, 0, 0.12);
  --shadow: 0 24px 80px rgba(15, 15, 15, 0.12);
  --hero-a: #ff8d3a;
  --hero-b: #ffd9bf;
  --hero-c: #ffffff;
}

:global(*) {
  box-sizing: border-box;
}

:global(html) {
  scroll-behavior: smooth;
}

:global(html),
:global(body),
:global(#app) {
  margin: 0;
  min-height: 100%;
}

:global(body) {
  font-family: "Bahnschrift", "Segoe UI Variable", "Microsoft YaHei UI", sans-serif;
  background:
    radial-gradient(circle at top left, rgba(255, 105, 0, 0.14), transparent 28%),
    linear-gradient(180deg, #fcfcfc 0%, var(--bg) 100%);
  color: var(--text);
}

:global(button),
:global(input),
:global(textarea),
:global(select) {
  font: inherit;
}

.layout {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
}

.sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  padding: 28px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(16px);
  border-right: 1px solid rgba(17, 17, 17, 0.06);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 28px;
}

.brand-mark {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #ff7a1a, #ff5a00);
  color: #fff;
  font-weight: 700;
  box-shadow: 0 14px 28px rgba(255, 105, 0, 0.24);
}

.brand-copy strong {
  display: block;
  font-size: 16px;
  letter-spacing: 0.02em;
}

.brand-copy span {
  color: var(--muted);
  font-size: 13px;
}

.sidebar-title {
  margin: 0 0 14px;
  font-size: 13px;
  font-weight: 700;
  color: var(--muted);
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.model-list {
  display: grid;
  gap: 10px;
}

.model-btn {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid transparent;
  border-radius: 22px;
  background: transparent;
  color: var(--text);
  text-align: left;
  cursor: pointer;
  transition:
    transform 180ms ease,
    background 180ms ease,
    border-color 180ms ease,
    box-shadow 180ms ease;
}

.model-btn:hover,
.model-btn:focus-visible {
  transform: translateX(4px);
  background: rgba(255, 255, 255, 0.88);
  border-color: rgba(17, 17, 17, 0.06);
  box-shadow: 0 10px 30px rgba(15, 15, 15, 0.06);
  outline: none;
}

.model-btn.active {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.98), rgba(255, 246, 240, 0.98));
  border-color: rgba(255, 105, 0, 0.14);
  box-shadow: 0 18px 44px rgba(255, 105, 0, 0.12);
}

.model-btn strong {
  display: block;
  margin-bottom: 4px;
  font-size: 16px;
}

.model-btn span {
  display: block;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.45;
}

.sidebar-foot {
  padding: 18px;
  border-radius: 24px;
  background: linear-gradient(180deg, #ffffff, #fff4eb);
  box-shadow: 0 16px 38px rgba(15, 15, 15, 0.08);
}

.sidebar-foot p {
  margin: 0 0 10px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.6;
}

.sidebar-foot a {
  color: var(--accent);
  text-decoration: none;
  font-weight: 700;
}

.content {
  padding: 24px;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  padding: 14px 18px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(17, 17, 17, 0.05);
  backdrop-filter: blur(14px);
}

.topbar-nav {
  display: flex;
  gap: 22px;
}

.topbar-nav a,
.topbar-meta a {
  color: var(--muted);
  text-decoration: none;
  font-size: 14px;
}

.topbar-meta {
  display: flex;
  gap: 18px;
  align-items: center;
}

.buy-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 18px;
  border: none;
  border-radius: 999px;
  background: var(--accent);
  color: #fff !important;
  cursor: pointer;
  text-decoration: none;
  box-shadow: 0 12px 24px rgba(255, 105, 0, 0.24);
}

.hero {
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(420px, 0.95fr);
  gap: 24px;
  align-items: center;
  padding: 42px;
  min-height: 700px;
  border-radius: 34px;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.96), rgba(255, 246, 240, 0.92)),
    linear-gradient(135deg, var(--hero-c), #fff1e7);
  box-shadow: var(--shadow);
}

.hero::before {
  content: "";
  position: absolute;
  inset: auto auto -120px -110px;
  width: 360px;
  height: 360px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 105, 0, 0.18), transparent 68%);
}

.hero-copy {
  position: relative;
  z-index: 1;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.hero-copy h1 {
  margin: 20px 0 14px;
  font-size: clamp(44px, 6vw, 82px);
  line-height: 1;
  letter-spacing: -0.04em;
}

.hero-copy p {
  max-width: 620px;
  margin: 0 0 18px;
  color: var(--muted);
  font-size: 18px;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin: 28px 0 30px;
}

.hero-actions .primary,
.hero-actions .secondary {
  padding: 14px 24px;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 700;
}

.hero-actions .primary {
  color: #fff;
  background: linear-gradient(135deg, #ff7a1a, #ff5a00);
  box-shadow: 0 16px 30px rgba(255, 105, 0, 0.22);
}

.hero-actions .secondary {
  color: var(--text);
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(17, 17, 17, 0.08);
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.stat-card {
  padding: 18px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(17, 17, 17, 0.06);
}

.stat-card strong {
  display: block;
  margin-bottom: 8px;
  font-size: 28px;
  letter-spacing: -0.04em;
}

.stat-card span {
  color: var(--muted);
  font-size: 14px;
}

.hero-visual {
  position: relative;
  min-height: 620px;
}

.hero-stage {
  position: absolute;
  inset: 0;
  border-radius: 34px;
  background:
    radial-gradient(circle at 24% 20%, var(--hero-b), transparent 34%),
    radial-gradient(circle at 82% 26%, rgba(255, 255, 255, 0.9), transparent 24%),
    linear-gradient(150deg, var(--hero-c), #fff4ec 54%, rgba(255, 255, 255, 0.65));
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.7);
}

.hero-device {
  position: absolute;
  right: 22px;
  bottom: 26px;
  width: min(100%, 520px);
  aspect-ratio: 1 / 1.16;
  border-radius: 42px;
  background:
    linear-gradient(155deg, rgba(255, 255, 255, 0.96), rgba(255, 255, 255, 0.45)),
    linear-gradient(135deg, rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.28));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.72),
    0 30px 50px rgba(20, 20, 20, 0.12);
  transform: rotate(-10deg);
  backdrop-filter: blur(24px);
}

.hero-device::before {
  content: "";
  position: absolute;
  inset: 18px;
  border-radius: 30px;
  background:
    radial-gradient(circle at 36% 32%, rgba(255, 255, 255, 0.9), transparent 18%),
    radial-gradient(circle at 52% 50%, var(--hero-a), transparent 30%),
    radial-gradient(circle at 58% 52%, rgba(255, 255, 255, 0.6), transparent 16%),
    linear-gradient(135deg, rgba(255, 255, 255, 0.92), rgba(255, 255, 255, 0.1));
}

.hero-ring {
  position: absolute;
  inset: 20% auto auto 12%;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.64);
  box-shadow:
    0 0 0 24px rgba(255, 255, 255, 0.16),
    0 0 0 56px rgba(255, 255, 255, 0.08);
  opacity: 0.95;
}

.float-card {
  position: absolute;
  padding: 16px 18px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.72);
  box-shadow: 0 16px 34px rgba(16, 16, 16, 0.08);
  animation: drift 6s ease-in-out infinite;
}

.float-card strong {
  display: block;
  margin-bottom: 4px;
  font-size: 22px;
}

.float-card span {
  color: var(--muted);
  font-size: 13px;
}

.card-top {
  left: 22px;
  top: 34px;
}

.card-mid {
  right: 10px;
  top: 120px;
  animation-delay: 1.2s;
}

.card-low {
  left: 44px;
  bottom: 40px;
  animation-delay: 2.1s;
}

.feature-strip {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.feature-card {
  padding: 24px;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(17, 17, 17, 0.06);
  box-shadow: 0 18px 44px rgba(15, 15, 15, 0.06);
}

.feature-card h3 {
  margin: 0 0 10px;
  font-size: 20px;
}

.feature-card p {
  margin: 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.7;
}

@keyframes drift {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@media (max-width: 1200px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .hero-visual {
    min-height: 540px;
  }

  .feature-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 920px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: static;
    height: auto;
    gap: 20px;
    border-right: none;
    border-bottom: 1px solid rgba(17, 17, 17, 0.06);
  }

  .model-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .content {
    padding-top: 18px;
  }
}

@media (max-width: 720px) {
  .content,
  .sidebar {
    padding: 16px;
  }

  .topbar {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }

  .topbar-nav {
    gap: 14px;
    flex-wrap: wrap;
  }

  .hero {
    padding: 26px 20px;
    border-radius: 26px;
  }

  .hero-copy h1 {
    font-size: 42px;
  }

  .stats,
  .feature-strip,
  .model-list {
    grid-template-columns: 1fr;
  }

  .hero-visual {
    min-height: 440px;
  }

  .hero-ring {
    width: 210px;
    height: 210px;
    left: 8%;
  }

  .hero-device {
    right: 8px;
    width: 88%;
    border-radius: 30px;
  }
}
</style>
