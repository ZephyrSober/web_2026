<script setup>
import { computed, reactive, ref } from "vue";
import BaseInput from "../components/BaseInput.vue";

const highlights = [
  { value: "128K", label: "长上下文推理能力" },
  { value: "4 in 1", label: "文本、图像、代码、语音协同" },
  { value: "24/7", label: "稳定在线服务" }
];

const form = reactive({
  username: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: ""
});

const touched = reactive({
  username: false,
  email: false,
  phone: false,
  password: false,
  confirmPassword: false
});

const submitState = ref({
  type: "",
  message: ""
});

const isSubmitting = ref(false);

const usernamePattern = /^[a-zA-Z0-9_]{2,20}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^1[3-9]\d{9}$/;
const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

const errors = computed(() => ({
  username: validateUsername(form.username),
  email: validateEmail(form.email),
  phone: validatePhone(form.phone),
  password: validatePassword(form.password),
  confirmPassword: validateConfirmPassword(form.confirmPassword)
}));

const isFormValid = computed(() => Object.values(errors.value).every((value) => !value));

function validateUsername(value) {
  if (!value.trim()) return "请输入用户名";
  if (!usernamePattern.test(value)) return "请输入 2-20 位字母、数字或下划线";
  return "";
}

function validateEmail(value) {
  if (!value.trim()) return "请输入邮箱";
  if (!emailPattern.test(value)) return "邮箱格式不正确";
  return "";
}

function validatePhone(value) {
  if (!value.trim()) return "请输入手机号";
  if (!phonePattern.test(value)) return "请输入有效的 11 位中国大陆手机号";
  return "";
}

function validatePassword(value) {
  if (!value) return "请输入密码";
  if (!passwordPattern.test(value)) return "密码至少 8 位，且需包含字母和数字";
  return "";
}

function validateConfirmPassword(value) {
  if (!value) return "请再次输入密码";
  if (value !== form.password) return "两次输入的密码不一致";
  return "";
}

function fieldError(name) {
  return touched[name] ? errors.value[name] : "";
}

function touchField(name) {
  touched[name] = true;
}

function touchAllFields() {
  Object.keys(touched).forEach((name) => {
    touched[name] = true;
  });
}

function resetForm() {
  form.username = "";
  form.email = "";
  form.phone = "";
  form.password = "";
  form.confirmPassword = "";

  Object.keys(touched).forEach((name) => {
    touched[name] = false;
  });
}

function setSubmitMessage(type, message) {
  submitState.value = { type, message };
}

async function submitRegister(payload) {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  const forcedFail = payload.email.toLowerCase().includes("fail");
  const randomFail = Math.random() < 0.15;

  if (forcedFail || randomFail) {
    return {
      ok: false,
      message: "注册失败，请稍后重试。"
    };
  }

  return {
    ok: true,
    message: "注册成功，欢迎加入 MiX AI Studio。"
  };
}

async function handleSubmit() {
  touchAllFields();

  if (!isFormValid.value) {
    setSubmitMessage("error", "请先修正表单错误后再提交。");
    return;
  }

  isSubmitting.value = true;
  setSubmitMessage("", "");

  const payload = {
    username: form.username.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    password: form.password,
    confirmPassword: form.confirmPassword
  };

  try {
    const result = await submitRegister(payload);
    setSubmitMessage(result.ok ? "success" : "error", result.message);

    if (result.ok) {
      resetForm();
    }
  } catch (error) {
    setSubmitMessage("error", "网络异常，请稍后再试。");
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<template>
  <main class="page-shell">
    <div class="topbar">
      <a class="brand" href="./index.html">
        <div class="brand-mark">AI</div>
        <div class="brand-copy">
          <strong>MiX AI Studio</strong>
          <span>智能模型产品矩阵</span>
        </div>
      </a>
      <a class="back-link" href="./index.html">返回产品首页</a>
    </div>

    <section class="experience">
      <section class="hero-panel">
        <div class="eyebrow">AI Experience</div>
        <h1>现在注册，即刻体验旗舰模型。</h1>
        <p>
          从产品首页进入后，用户会直接来到这张与品牌风格一致的注册卡片。完成账户创建后，
          就能立即开启模型试用、协作创作与多模态体验。
        </p>

        <div class="highlight-grid">
          <article v-for="item in highlights" :key="item.value" class="highlight-card">
            <strong>{{ item.value }}</strong>
            <span>{{ item.label }}</span>
          </article>
        </div>

        <div class="visual-stage" aria-hidden="true">
          <div class="visual-ring"></div>
          <div class="visual-device"></div>
          <div class="floating-pill pill-top">
            <strong>HyperMind X1</strong>
            旗舰模型首选入口
          </div>
          <div class="floating-pill pill-mid">
            <strong>0.7s</strong>
            平均首字响应
          </div>
        </div>
      </section>

      <section class="form-panel">
        <header class="form-head">
          <div class="form-badge">Create Account</div>
          <h2>用户注册</h2>
          <p>Join us and build something beautiful.</p>
        </header>

        <form class="register-form" novalidate @submit.prevent="handleSubmit">
          <BaseInput
            id="username"
            v-model="form.username"
            label="用户名"
            caption="Username"
            placeholder="请输入用户名"
            autocomplete="username"
            :error="fieldError('username')"
            @blur="touchField('username')"
          />

          <BaseInput
            id="email"
            v-model="form.email"
            label="邮箱"
            caption="Email"
            type="email"
            placeholder="name@example.com"
            autocomplete="email"
            :error="fieldError('email')"
            @blur="touchField('email')"
          />

          <BaseInput
            id="phone"
            v-model="form.phone"
            label="手机号"
            caption="Mobile"
            type="tel"
            placeholder="请输入 11 位手机号"
            autocomplete="tel"
            :error="fieldError('phone')"
            @blur="touchField('phone')"
          />

          <BaseInput
            id="password"
            v-model="form.password"
            label="密码"
            caption="Password"
            type="password"
            placeholder="至少 8 位，且包含字母和数字"
            autocomplete="new-password"
            :error="fieldError('password')"
            @blur="touchField('password')"
          />

          <BaseInput
            id="confirm-password"
            v-model="form.confirmPassword"
            label="确认密码"
            caption="Confirm Password"
            type="password"
            placeholder="请再次输入密码"
            autocomplete="new-password"
            :error="fieldError('confirmPassword')"
            @blur="touchField('confirmPassword')"
          />

          <button class="submit-btn" type="submit" :disabled="isSubmitting || !isFormValid">
            {{ isSubmitting ? "提交中..." : "注册 / Sign Up" }}
          </button>
        </form>

        <p
          v-if="submitState.message"
          class="submit-message"
          :class="submitState.type === 'success' ? 'submit-message--ok' : 'submit-message--error'"
          role="status"
        >
          {{ submitState.message }}
        </p>
      </section>
    </section>
  </main>
</template>

<style scoped>
:global(:root) {
  --bg: #f5f5f7;
  --surface: rgba(255, 255, 255, 0.86);
  --surface-strong: #ffffff;
  --text: #111111;
  --muted: #6f6f73;
  --line: rgba(17, 17, 17, 0.08);
  --accent: #ff6900;
  --accent-soft: rgba(255, 105, 0, 0.12);
  --success: #14ae5c;
  --danger: #d93f0b;
  --shadow: 0 24px 80px rgba(15, 15, 15, 0.12);
}

:global(*) {
  box-sizing: border-box;
}

:global(html),
:global(body),
:global(#app) {
  margin: 0;
  min-height: 100%;
}

:global(body) {
  font-family: "Bahnschrift", "Segoe UI Variable", "Microsoft YaHei UI", sans-serif;
  color: var(--text);
  background:
    radial-gradient(circle at top left, rgba(255, 105, 0, 0.14), transparent 28%),
    linear-gradient(180deg, #fcfcfc 0%, var(--bg) 100%);
}

:global(a),
:global(button),
:global(input) {
  font: inherit;
}

.page-shell {
  min-height: 100vh;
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

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: var(--text);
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

.back-link {
  color: var(--muted);
  text-decoration: none;
  font-size: 14px;
}

.experience {
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(420px, 0.95fr);
  gap: 24px;
  align-items: stretch;
  padding: 28px;
  border-radius: 34px;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.96), rgba(255, 246, 240, 0.92)),
    linear-gradient(135deg, #ffffff, #fff1e7);
  box-shadow: var(--shadow);
}

.experience::before {
  content: "";
  position: absolute;
  inset: auto auto -140px -120px;
  width: 360px;
  height: 360px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 105, 0, 0.16), transparent 68%);
}

.hero-panel {
  position: relative;
  padding: 24px 18px 24px 10px;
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

.hero-panel h1 {
  margin: 18px 0 14px;
  font-size: clamp(42px, 5.4vw, 72px);
  line-height: 1;
  letter-spacing: -0.04em;
}

.hero-panel p {
  max-width: 620px;
  margin: 0 0 22px;
  color: var(--muted);
  font-size: 18px;
  line-height: 1.7;
}

.highlight-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 22px;
}

.highlight-card {
  padding: 18px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(17, 17, 17, 0.06);
}

.highlight-card strong {
  display: block;
  margin-bottom: 8px;
  font-size: 28px;
  letter-spacing: -0.04em;
}

.highlight-card span {
  color: var(--muted);
  font-size: 14px;
}

.visual-stage {
  position: relative;
  min-height: 300px;
  border-radius: 32px;
  background:
    radial-gradient(circle at 18% 18%, rgba(255, 199, 163, 0.95), transparent 30%),
    radial-gradient(circle at 82% 22%, rgba(255, 255, 255, 0.96), transparent 18%),
    linear-gradient(150deg, #fff9f5, #fff0e5 56%, rgba(255, 255, 255, 0.76));
  border: 1px solid rgba(255, 255, 255, 0.8);
  overflow: hidden;
}

.visual-device {
  position: absolute;
  right: 22px;
  bottom: 22px;
  width: min(100%, 340px);
  aspect-ratio: 1 / 1.12;
  border-radius: 34px;
  background:
    linear-gradient(155deg, rgba(255, 255, 255, 0.98), rgba(255, 255, 255, 0.46)),
    linear-gradient(135deg, rgba(255, 255, 255, 0.85), rgba(255, 255, 255, 0.24));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.74),
    0 30px 50px rgba(20, 20, 20, 0.1);
  transform: rotate(-10deg);
  backdrop-filter: blur(24px);
}

.visual-device::before {
  content: "";
  position: absolute;
  inset: 16px;
  border-radius: 28px;
  background:
    radial-gradient(circle at 38% 34%, rgba(255, 255, 255, 0.9), transparent 18%),
    radial-gradient(circle at 54% 54%, #ff8d3a, transparent 30%),
    linear-gradient(135deg, rgba(255, 255, 255, 0.94), rgba(255, 255, 255, 0.16));
}

.visual-ring {
  position: absolute;
  inset: 18% auto auto 10%;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.76);
  box-shadow:
    0 0 0 22px rgba(255, 255, 255, 0.18),
    0 0 0 48px rgba(255, 255, 255, 0.09);
}

.floating-pill {
  position: absolute;
  padding: 14px 16px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid rgba(255, 255, 255, 0.72);
  box-shadow: 0 14px 32px rgba(16, 16, 16, 0.08);
  color: var(--muted);
  font-size: 13px;
  animation: drift 6s ease-in-out infinite;
}

.floating-pill strong {
  display: block;
  margin-bottom: 4px;
  color: var(--text);
  font-size: 20px;
}

.pill-top {
  left: 20px;
  top: 24px;
}

.pill-mid {
  right: 16px;
  top: 84px;
  animation-delay: 1.2s;
}

.form-panel {
  position: relative;
  z-index: 1;
  padding: 24px;
  border-radius: 30px;
  background: rgba(255, 255, 255, 0.76);
  border: 1px solid rgba(17, 17, 17, 0.06);
  box-shadow: 0 18px 44px rgba(15, 15, 15, 0.06);
  backdrop-filter: blur(14px);
}

.form-head {
  margin-bottom: 18px;
}

.form-badge {
  display: inline-block;
  margin-bottom: 12px;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.form-head h2 {
  margin: 0 0 8px;
  font-size: 34px;
  letter-spacing: -0.03em;
}

.form-head p {
  margin: 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.6;
}

.register-form {
  display: grid;
  gap: 14px;
}

.submit-btn {
  margin-top: 8px;
  width: 100%;
  border: none;
  border-radius: 999px;
  padding: 14px 16px;
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
  background: linear-gradient(135deg, #ff7a1a, #ff5a00);
  cursor: pointer;
  box-shadow: 0 16px 30px rgba(255, 105, 0, 0.22);
  transition:
    transform 180ms ease,
    filter 180ms ease,
    opacity 180ms ease;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  filter: saturate(1.06);
}

.submit-btn:disabled {
  cursor: not-allowed;
  opacity: 0.55;
  box-shadow: none;
}

.submit-message {
  margin: 16px 0 0;
  padding: 12px 14px;
  border-radius: 16px;
  font-size: 14px;
  border: 1px solid transparent;
}

.submit-message--ok {
  color: var(--success);
  border-color: rgba(20, 174, 92, 0.2);
  background: rgba(20, 174, 92, 0.08);
}

.submit-message--error {
  color: var(--danger);
  border-color: rgba(217, 63, 11, 0.18);
  background: rgba(217, 63, 11, 0.08);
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
  .experience {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .page-shell {
    padding: 16px;
  }

  .topbar {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }

  .experience {
    padding: 18px;
    border-radius: 26px;
  }

  .hero-panel {
    padding: 10px 0 0;
  }

  .hero-panel h1 {
    font-size: 42px;
  }

  .highlight-grid {
    grid-template-columns: 1fr;
  }

  .visual-stage {
    min-height: 240px;
  }

  .visual-ring {
    width: 170px;
    height: 170px;
  }

  .visual-device {
    width: 74%;
    border-radius: 28px;
  }

  .form-panel {
    padding: 18px;
    border-radius: 24px;
  }
}
</style>
