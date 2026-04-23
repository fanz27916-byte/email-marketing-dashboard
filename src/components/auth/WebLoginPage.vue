<template>
  <div class="login-page">
    <!-- 左侧品牌区域 - 现代渐变设计 -->
    <div class="login-left">
      <div class="brand-section">
        <!-- 品牌logo -->
        <div class="logo-container">
          <div class="logo-circle">
            <svg class="logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="logo-text">
            <span class="logo-name">EmailFlow</span>
            <span class="logo-tagline">Marketing Dashboard</span>
          </div>
        </div>

        <!-- 主要品牌内容 -->
        <div class="brand-content">
          <h1 class="brand-title">
            <span class="title-line">Welcome to</span>
            <span class="title-highlight">EmailFlow Pro</span>
          </h1>
          <p class="brand-subtitle">
            Transform your email marketing with AI-powered insights and automation
          </p>
          
          <!-- 特性列表 -->
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon-wrapper">
                <svg class="feature-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="feature-content">
                <h3 class="feature-title">AI-Powered Analytics</h3>
                <p class="feature-desc">Get intelligent insights and recommendations</p>
              </div>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon-wrapper">
                <svg class="feature-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="feature-content">
                <h3 class="feature-title">Real-time Tracking</h3>
                <p class="feature-desc">Monitor campaigns with live dashboards</p>
              </div>
            </div>
            
            <div class="feature-card">
              <div class="feature-icon-wrapper">
                <svg class="feature-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="feature-content">
                <h3 class="feature-title">Enterprise Security</h3>
                <p class="feature-desc">Bank-level encryption and compliance</p>
              </div>
            </div>
          </div>
          
          <!-- 统计数据 -->
          <div class="stats-container">
            <div class="stat-item">
              <div class="stat-number">10K+</div>
              <div class="stat-label">Active Users</div>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <div class="stat-number">99.9%</div>
              <div class="stat-label">Uptime</div>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <div class="stat-number">24/7</div>
              <div class="stat-label">Support</div>
            </div>
          </div>
        </div>

        <!-- 品牌页脚 -->
        <div class="brand-footer">
          <div class="footer-links">
            <a href="#" class="footer-link">Privacy Policy</a>
            <span class="footer-divider">•</span>
            <a href="#" class="footer-link">Terms of Service</a>
            <span class="footer-divider">•</span>
            <a href="#" class="footer-link">Contact Us</a>
          </div>
          <p class="copyright">© 2024 EmailFlow. All rights reserved.</p>
        </div>
      </div>
      
      <!-- 装饰元素 -->
      <div class="decoration-element element-1"></div>
      <div class="decoration-element element-2"></div>
      <div class="decoration-element element-3"></div>
    </div>

    <!-- 右侧登录表单区域 - 玻璃态设计 -->
    <div class="login-right">
      <div class="login-container">
        <!-- 返回按钮 -->
        <button class="back-button" @click="goBack">
          <svg class="back-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Back
        </button>

        <!-- 登录表单卡片 -->
        <div class="login-card">
          <!-- 表单头部 -->
          <div class="login-header">
            <div class="avatar-container">
              <div class="avatar">
                <svg class="avatar-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
            </div>
            <h2 class="login-title">Welcome Back</h2>
            <p class="login-subtitle">Sign in to continue to your dashboard</p>
          </div>

          <!-- 表单内容 -->
          <form class="login-form" @submit.prevent="handleLogin">
            <!-- 错误消息 -->
            <div v-if="errorMessage" class="error-message">
              <svg class="error-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>{{ errorMessage }}</span>
            </div>

            <!-- 邮箱输入 -->
            <div class="form-group">
              <label for="email" class="form-label">
                <svg class="label-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Email Address
              </label>
              <div class="input-wrapper">
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  class="form-input"
                  :class="{ 'input-error': errorMessage && !form.email }"
                  placeholder="Enter your email"
                  required
                  @input="errorMessage = ''"
                />
                <div class="input-border"></div>
              </div>
            </div>

            <!-- 密码输入 -->
            <div class="form-group">
              <div class="label-row">
                <label for="password" class="form-label">
                  <svg class="label-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  Password
                </label>
                <a href="#" class="forgot-password" @click.prevent="handleForgotPassword">
                  Forgot password?
                </a>
              </div>
              <div class="input-wrapper">
                <input
                  id="password"
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  class="form-input"
                  :class="{ 'input-error': errorMessage && !form.password }"
                  placeholder="Enter your password"
                  required
                  @input="errorMessage = ''"
                />
                <div class="input-border"></div>
                <button type="button" class="password-toggle" @click="showPassword = !showPassword">
                  <svg class="eye-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path v-if="showPassword" d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24M1 1l22 22" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <path v-else d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>

            <!-- 记住我选项 -->
            <div class="form-group remember-group">
              <label class="checkbox-container">
                <input type="checkbox" v-model="form.remember" class="checkbox-input" />
                <span class="checkbox-custom">
                  <svg v-if="form.remember" class="checkbox-check" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </span>
                <span class="checkbox-text">Remember me for 30 days</span>
              </label>
            </div>

            <!-- 登录按钮 -->
            <button type="submit" class="login-button" :disabled="loading">
              <span v-if="loading" class="button-loading">
                <svg class="spinner" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity="0.25"/>
                  <path d="M12 2a10 10 0 0110 10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
                </svg>
                Signing in...
              </span>
              <span v-else class="button-content">
                Sign In
                <svg class="button-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </button>

            <!-- 社交登录分隔线 -->
            <div class="divider">
              <span class="divider-line"></span>
              <span class="divider-text">Or continue with</span>
              <span class="divider-line"></span>
            </div>

            <!-- 社交登录按钮 -->
            <div class="social-login">
              <button type="button" class="social-button google" @click="handleSocialLogin('google')">
                <svg class="social-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span>Google</span>
              </button>
              <button type="button" class="social-button github" @click="handleSocialLogin('github')">
                <svg class="social-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" fill="currentColor"/>
                </svg>
                <span>GitHub</span>
              </button>
            </div>

            <!-- 注册链接 -->
            <div class="signup-link">
              Don't have an account? 
              <a href="#" class="signup-text" @click.prevent="handleSignUp">
                Create account
                <svg class="signup-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </a>
            </div>
          </form>

          <!-- 表单页脚 -->
          <div class="login-footer">
            <p>By signing in, you agree to our 
              <a href="#" class="footer-link">Terms of Service</a> and 
              <a href="#" class="footer-link">Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../../services/auth'

const router = useRouter()

const form = reactive({
  email: '',
  password: '',
  remember: false
})

const showPassword = ref(false)
const loading = ref(false)
const errorMessage = ref('')

const handleLogin = async () => {
  // 验证表单
  if (!form.email || !form.password) {
    errorMessage.value = 'Please fill in all fields'
    return
  }

  // 简单的邮箱格式验证
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(form.email)) {
    errorMessage.value = 'Please enter a valid email address'
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    // 调用认证服务
    const response = await authService.login({
      email: form.email,
      password: form.password
    })

    if (response.success) {
      // 保存认证信息
      authService.setAuth(response.data.token, response.data.user)
      
      // 显示成功消息
      alert(`Welcome back, ${response.data.user.name}!`)
      
      // 跳转到仪表板
      router.push('/')
    } else {
      errorMessage.value = response.error || 'Login failed'
    }
  } catch (error) {
    console.error('Login error:', error)
    errorMessage.value = error.error || 'An error occurred. Please try again.'
  } finally {
    loading.value = false
  }
}

const handleSocialLogin = (provider) => {
  alert(`Redirecting to ${provider} login...`)
  // 这里可以添加实际的社交登录逻辑
  // 例如：window.location.href = `/auth/${provider}`
}

const handleForgotPassword = () => {
  alert('Redirecting to password reset page...')
  // 这里可以添加忘记密码的逻辑
}

const handleSignUp = () => {
  alert('Redirecting to sign up page...')
  // 这里可以添加注册页面的跳转逻辑
  // router.push('/register')
}

const goBack = () => {
  router.back()
}
</script>

<style scoped>
/* 现代设计变量 */
:root {
  --primary: #6366f1;
  --primary-hover: #4f46e5;
  --primary-light: #818cf8;
  --primary-dark: #4338ca;
  --primary-gradient: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  --secondary: #10b981;
  --secondary-hover: #0da271;
  --gray-50: #f9fafb;
  --gray-100: #f3f4f6;
  --gray-200: #e5e7eb;
  --gray-300: #d1d5db;
  --gray-400: #9ca3af;
  --gray-500: #6b7280;
  --gray-600: #4b5563;
  --gray-700: #374151;
  --gray-800: #1f2937;
  --gray-900: #111827;
  --white: #ffffff;
  --black: #000000;
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
  --radius: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --glass-bg: rgba(255, 255, 255, 0.1);
  --glass-border: rgba(255, 255, 255, 0.2);
  --glass-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

/* 基础重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: #f8fafc;
}

/* 登录页面容器 */
.login-page {
  display: flex;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;
}

/* 左侧品牌区域 - 现代渐变背景 */
.login-left {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem 3rem;
  background: linear-gradient(135deg, 
    rgba(99, 102, 241, 0.95) 0%, 
    rgba(139, 92, 246, 0.95) 50%,
    rgba(167, 139, 250, 0.95) 100%);
  color: var(--white);
  position: relative;
  overflow: hidden;
}

/* 背景装饰元素 */
.login-left::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.05) 0%, transparent 50%);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

/* 装饰元素 */
.decoration-element {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.element-1 {
  width: 300px;
  height: 300px;
  top: -150px;
  right: -150px;
  opacity: 0.3;
}

.element-2 {
  width: 200px;
  height: 200px;
  bottom: -100px;
  left: -100px;
  opacity: 0.2;
}

.element-3 {
  width: 150px;
  height: 150px;
  top: 50%;
  left: 10%;
  opacity: 0.15;
}

/* 品牌区域 */
.brand-section {
  max-width: 520px;
  z-index: 10;
  position: relative;
}

/* Logo 容器 */
.logo-container {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 3rem;
}

.logo-circle {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.logo-circle:hover {
  transform: rotate(15deg);
  background: rgba(255, 255, 255, 0.25);
}

.logo-icon {
  width: 28px;
  height: 28px;
  color: var(--white);
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.logo-name {
  font-size: 1.75rem;
  font-weight: 800;
  letter-spacing: -0.025em;
  background: linear-gradient(to right, #ffffff, #e0e7ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.logo-tagline {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
  margin-top: 0.25rem;
}

/* 品牌标题 */
.brand-content {
  margin-bottom: 3rem;
}

.brand-title {
  font-size: 3.5rem;
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.title-line {
  font-size: 2.5rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

.title-highlight {
  font-size: 3.5rem;
  background: linear-gradient(135deg, #ffffff 0%, #c7d2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
  display: inline-block;
}

.title-highlight::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
  border-radius: 2px;
}

.brand-subtitle {
  font-size: 1.125rem;
  color: rgba(255, 255, 255, 0.85);
  margin-bottom: 3rem;
  line-height: 1.6;
  max-width: 400px;
}

/* 特性网格 */
.features-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
  margin-bottom: 3rem;
}

.feature-card {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1.25rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius);
  transition: all 0.3s ease;
}

.feature-card:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateY(-2px);
  border-color: rgba(255, 255, 255, 0.3);
}

.feature-icon-wrapper {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.feature-icon {
  width: 20px;
  height: 20px;
  color: var(--white);
}

.feature-content {
  flex: 1;
}

.feature-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--white);
  margin-bottom: 0.25rem;
}

.feature-desc {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.4;
}

/* 统计数据 */
.stats-container {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius);
}

.stat-item {
  text-align: center;
  flex: 1;
}

.stat-number {
  font-size: 2rem;
  font-weight: 800;
  color: var(--white);
  margin-bottom: 0.25rem;
  background: linear-gradient(135deg, #ffffff, #c7d2fe);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.stat-label {
  font-size: 0.875rem;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
}

.stat-divider {
  width: 1px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
}

/* 品牌页脚 */
.brand-footer {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.footer-link {
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  transition: color 0.2s;
}

.footer-link:hover {
  color: var(--white);
}

.footer-divider {
  color: rgba(255, 255, 255, 0.4);
  font-size: 0.875rem;
}

.copyright {
  text-align: center;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
}

/* 右侧登录表单区域 */
.login-right {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: var(--white);
  position: relative;
  overflow: hidden;
}

.login-right::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 80% 20%, rgba(99, 102, 241, 0.05) 0%, transparent 50%),
    radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.05) 0%, transparent 50%);
}

.login-container {
  width: 100%;
  max-width: 440px;
  z-index: 10;
  position: relative;
}

/* 返回按钮 */
.back-button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: none;
  border: none;
  color: var(--gray-600);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  padding: 0.5rem;
  margin-bottom: 2rem;
  transition: color 0.2s;
  border-radius: var(--radius);
}

.back-button:hover {
  color: var(--gray-800);
  background: var(--gray-100);
}

.back-icon {
  width: 16px;
  height: 16px;
}

/* 登录卡片 */
.login-card {
  background: var(--white);
  border-radius: var(--radius-lg);
  padding: 3rem;
  box-shadow: var(--shadow-xl);
  border: 1px solid var(--gray-200);
  position: relative;
  overflow: hidden;
}

.login-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: var(--primary-gradient);
}

/* 表单头部 */
.login-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.avatar-container {
  margin-bottom: 1.5rem;
}

.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary-light), var(--primary));
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4px solid var(--gray-100);
  box-shadow: var(--shadow-md);
}

.avatar-icon {
  width: 40px;
  height: 40px;
  color: var(--white);
}

.login-title {
  font-size: 2rem;
  font-weight: 700;
  color: var(--gray-900);
  margin-bottom: 0.5rem;
  letter-spacing: -0.025em;
}

.login-subtitle {
  color: var(--gray-600);
  font-size: 0.9375rem;
  line-height: 1.5;
}

/* 表单样式 */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* 错误消息 */
.error-message {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.05));
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: var(--radius);
  color: #dc2626;
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 0.5rem;
  animation: slideIn 0.3s ease-out;
}

.error-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

/* 表单组 */
.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--gray-700);
}

.label-icon {
  width: 16px;
  height: 16px;
  color: var(--gray-500);
}

.label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.forgot-password {
  font-size: 0.875rem;
  color: var(--primary);
  text-decoration: none;
  font-weight: 500;
  transition: all 0.2s;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
}

.forgot-password:hover {
  color: var(--primary-hover);
  background: var(--gray-100);
}

/* 输入框包装器 */
.input-wrapper {
  position: relative;
}

.form-input {
  width: 100%;
  padding: 1rem 1rem 1rem 3rem;
  border: 2px solid var(--gray-200);
  border-radius: var(--radius);
  font-size: 0.9375rem;
  color: var(--gray-900);
  background: var(--white);
  transition: all 0.3s ease;
  font-family: inherit;
}

.form-input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.1);
}

.form-input::placeholder {
  color: var(--gray-400);
}

.input-border {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--primary-gradient);
  transform: scaleX(0);
  transition: transform 0.3s ease;
  border-radius: 0 0 var(--radius) var(--radius);
}

.form-input:focus + .input-border {
  transform: scaleX(1);
}

.input-error {
  border-color: #ef4444 !important;
}

.input-error:focus {
  box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.1) !important;
}

/* 密码切换按钮 */
.password-toggle {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  padding: 0.5rem;
  cursor: pointer;
  color: var(--gray-400);
  transition: all 0.2s;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.password-toggle:hover {
  color: var(--gray-600);
  background: var(--gray-100);
}

.eye-icon {
  width: 20px;
  height: 20px;
}

/* 记住我选项 */
.remember-group {
  margin-top: 0.5rem;
}

.checkbox-container {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  user-select: none;
}

.checkbox-input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}

.checkbox-custom {
  width: 20px;
  height: 20px;
  border: 2px solid var(--gray-300);
  border-radius: 6px;
  background: var(--white);
  transition: all 0.2s;
  position: relative;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.checkbox-input:checked + .checkbox-custom {
  background: var(--primary);
  border-color: var(--primary);
}

.checkbox-check {
  width: 12px;
  height: 12px;
  color: var(--white);
  opacity: 0;
  transform: scale(0.8);
  transition: all 0.2s;
}

.checkbox-input:checked + .checkbox-custom .checkbox-check {
  opacity: 1;
  transform: scale(1);
}

.checkbox-text {
  font-size: 0.875rem;
  color: var(--gray-700);
  font-weight: 500;
}

/* 登录按钮 */
.login-button {
  width: 100%;
  padding: 1rem 1.5rem;
  background: var(--primary-gradient);
  color: var(--white);
  border: none;
  border-radius: var(--radius);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 1rem;
  position: relative;
  overflow: hidden;
}

.login-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  transition: left 0.5s ease;
}

.login-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.login-button:hover:not(:disabled)::before {
  left: 100%;
}

.login-button:active:not(:disabled) {
  transform: translateY(0);
}

.login-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
}

.button-content {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.button-icon {
  width: 20px;
  height: 20px;
  transition: transform 0.2s;
}

.login-button:hover:not(:disabled) .button-icon {
  transform: translateX(4px);
}

.button-loading {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.spinner {
  width: 20px;
  height: 20px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 分隔线 */
.divider {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 2rem 0;
}

.divider-line {
  flex: 1;
  height: 1px;
  background: var(--gray-200);
}

.divider-text {
  font-size: 0.75rem;
  color: var(--gray-500);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
}

/* 社交登录 */
.social-login {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.social-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 0.875rem 1rem;
  border: 2px solid var(--gray-200);
  border-radius: var(--radius);
  background: var(--white);
  color: var(--gray-700);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.social-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.05), transparent);
  transition: left 0.5s ease;
}

.social-button:hover {
  border-color: var(--gray-300);
  transform: translateY(-1px);
  box-shadow: var(--shadow);
}

.social-button:hover::before {
  left: 100%;
}

.social-button.google:hover {
  border-color: #4285F4;
  background: rgba(66, 133, 244, 0.05);
}

.social-button.github:hover {
  border-color: var(--gray-800);
  background: rgba(31, 41, 55, 0.05);
}

.social-icon {
  width: 20px;
  height: 20px;
}

.social-button.github .social-icon {
  color: var(--gray-800);
}

/* 注册链接 */
.signup-link {
  text-align: center;
  font-size: 0.9375rem;
  color: var(--gray-600);
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--gray-200);
}

.signup-text {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--primary);
  text-decoration: none;
  font-weight: 600;
  transition: all 0.2s;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
}

.signup-text:hover {
  color: var(--primary-hover);
  background: var(--gray-100);
}

.signup-icon {
  width: 16px;
  height: 16px;
  transition: transform 0.2s;
}

.signup-text:hover .signup-icon {
  transform: translateX(4px);
}

/* 表单页脚 */
.login-footer {
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--gray-200);
  text-align: center;
  font-size: 0.75rem;
  color: var(--gray-500);
}

.footer-link {
  color: var(--gray-600);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.footer-link:hover {
  color: var(--gray-800);
  text-decoration: underline;
}

/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-10px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.login-card {
  animation: fadeIn 0.6s ease-out;
}

.form-group {
  animation: fadeIn 0.6s ease-out;
  animation-fill-mode: both;
}

.form-group:nth-child(1) { animation-delay: 0.1s; }
.form-group:nth-child(2) { animation-delay: 0.2s; }
.form-group:nth-child(3) { animation-delay: 0.3s; }
.login-button { animation-delay: 0.4s; }
.divider { animation-delay: 0.5s; }
.social-login { animation-delay: 0.6s; }
.signup-link { animation-delay: 0.7s; }

/* 浮动动画 */
.avatar {
  animation: float 3s ease-in-out infinite;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .login-page {
    flex-direction: column;
  }
  
  .login-left {
    padding: 3rem 2rem;
    min-height: 40vh;
  }
  
  .brand-title {
    font-size: 2.75rem;
  }
  
  .title-line {
    font-size: 2rem;
  }
  
  .title-highlight {
    font-size: 2.75rem;
  }
  
  .stats-container {
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .stat-divider {
    width: 100%;
    height: 1px;
  }
}

@media (max-width: 768px) {
  .login-left {
    padding: 2rem 1.5rem;
    min-height: 35vh;
  }
  
  .brand-title {
    font-size: 2.25rem;
  }
  
  .title-line {
    font-size: 1.75rem;
  }
  
  .title-highlight {
    font-size: 2.25rem;
  }
  
  .brand-subtitle {
    font-size: 1rem;
  }
  
  .login-right {
    padding: 1.5rem;
  }
  
  .login-card {
    padding: 2rem;
  }
  
  .social-login {
    grid-template-columns: 1fr;
  }
  
  .features-grid {
    display: none;
  }
}

@media (max-width: 480px) {
  .login-left {
    padding: 1.5rem;
    min-height: 30vh;
  }
  
  .brand-title {
    font-size: 1.875rem;
  }
  
  .title-line {
    font-size: 1.5rem;
  }
  
  .title-highlight {
    font-size: 1.875rem;
  }
  
  .logo-container {
    flex-direction: column;
    text-align: center;
    gap: 0.75rem;
  }
  
  .logo-text {
    align-items: center;
  }
  
  .login-card {
    padding: 1.5rem;
  }
  
  .avatar {
    width: 64px;
    height: 64px;
  }
  
  .avatar-icon {
    width: 32px;
    height: 32px;
  }
  
  .login-title {
    font-size: 1.75rem;
  }
}

/* 暗色模式支持 */
@media (prefers-color-scheme: dark) {
  .login-right {
    background: var(--gray-900);
  }
  
  .login-card {
    background: var(--gray-800);
    border-color: var(--gray-700);
  }
  
  .login-title {
    color: var(--white);
  }
  
  .login-subtitle {
    color: var(--gray-400);
  }
  
  .form-label {
    color: var(--gray-300);
  }
  
  .form-input {
    background: var(--gray-800);
    border-color: var(--gray-700);
    color: var(--white);
  }
  
  .form-input::placeholder {
    color: var(--gray-500);
  }
  
  .checkbox-text {
    color: var(--gray-300);
  }
  
  .checkbox-custom {
    background: var(--gray-800);
    border-color: var(--gray-700);
  }
  
  .social-button {
    background: var(--gray-800);
    border-color: var(--gray-700);
    color: var(--gray-300);
  }
  
  .social-button:hover {
    background: var(--gray-700);
    border-color: var(--gray-600);
  }
  
  .divider-line {
    background: var(--gray-700);
  }
  
  .divider-text {
    color: var(--gray-500);
  }
  
  .signup-link {
    color: var(--gray-400);
    border-color: var(--gray-700);
  }
  
  .login-footer {
    color: var(--gray-500);
    border-color: var(--gray-700);
  }
  
  .footer-link {
    color: var(--gray-400);
  }
  
  .footer-link:hover {
    color: var(--gray-300);
  }
  
  .forgot-password:hover {
    background: var(--gray-700);
  }
  
  .signup-text:hover {
    background: var(--gray-700);
  }
  
  .back-button:hover {
    background: var(--gray-800);
  }
}

/* 打印样式 */
@media print {
  .login-left {
    display: none;
  }
  
  .login-right {
    width: 100%;
    background: white;
  }
  
  .login-card {
    box-shadow: none;
    border: 1px solid #ddd;
  }
}
</style>
