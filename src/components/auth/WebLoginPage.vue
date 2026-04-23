<template>
  <div class="login-container">
    <!-- 登录表单卡片 -->
    <div class="login-card">
      <!-- Logo区域 -->
      <div class="logo-section">
        <div class="logo">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" rx="8" fill="#6366F1"/>
            <path d="M20 12L12 16L20 20L28 16L20 12Z" fill="white"/>
            <path d="M12 24L20 28L28 24" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M12 20L20 24L28 20" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <h1 class="logo-text">EmailFlow</h1>
        </div>
        <p class="welcome-text">Welcome back to your dashboard</p>
      </div>

      <!-- 表单区域 -->
      <form @submit.prevent="handleLogin" class="login-form">
        <!-- 邮箱输入 -->
        <div class="form-group">
          <label for="email" class="form-label">Email Address</label>
          <div class="input-wrapper">
            <svg class="input-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2.5 6.66667L8.08552 10.7519C8.29127 10.9098 8.54326 11 8.80278 11H11.1972C11.4567 11 11.7087 10.9098 11.9145 10.7519L17.5 6.66667M4.16667 15.8333H15.8333C16.7538 15.8333 17.5 15.0871 17.5 14.1667V5.83333C17.5 4.91286 16.7538 4.16667 15.8333 4.16667H4.16667C3.24619 4.16667 2.5 4.91286 2.5 5.83333V14.1667C2.5 15.0871 3.24619 15.8333 4.16667 15.8333Z" stroke="#6B7280" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <input
              id="email"
              v-model="form.email"
              type="email"
              placeholder="Enter your email"
              class="form-input"
              required
            />
          </div>
        </div>

        <!-- 密码输入 -->
        <div class="form-group">
          <div class="form-label-row">
            <label for="password" class="form-label">Password</label>
            <a href="#" class="forgot-password">Forgot password?</a>
          </div>
          <div class="input-wrapper">
            <svg class="input-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15.8333 9.16667H4.16667C3.24619 9.16667 2.5 9.91286 2.5 10.8333V15.8333C2.5 16.7538 3.24619 17.5 4.16667 17.5H15.8333C16.7538 17.5 17.5 16.7538 17.5 15.8333V10.8333C17.5 9.91286 16.7538 9.16667 15.8333 9.16667Z" stroke="#6B7280" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M5.83333 9.16667V5.83333C5.83333 4.45262 6.57946 3.22893 7.7381 2.59378C8.89674 1.95863 10.2699 2.00063 11.3864 2.70472C12.5029 3.40881 13.1944 4.67918 13.1944 6.07143C13.1944 7.46368 12.5029 8.73405 11.3864 9.43814C10.2699 10.1422 8.89674 10.1842 7.7381 9.54908C6.57946 8.91393 5.83333 7.69024 5.83333 6.30952V6.30952" stroke="#6B7280" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <input
              id="password"
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Enter your password"
              class="form-input"
              required
            />
            <button
              type="button"
              class="password-toggle"
              @click="showPassword = !showPassword"
            >
              <svg v-if="showPassword" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.5 10C2.5 10 5.22727 4.58333 10 4.58333C14.7727 4.58333 17.5 10 17.5 10C17.5 10 14.7727 15.4167 10 15.4167C5.22727 15.4167 2.5 10 2.5 10Z" stroke="#6B7280" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M10 12.0833C11.1506 12.0833 12.0833 11.1506 12.0833 10C12.0833 8.8494 11.1506 7.91667 10 7.91667C8.8494 7.91667 7.91667 8.8494 7.91667 10C7.91667 11.1506 8.8494 12.0833 10 12.0833Z" stroke="#6B7280" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg v-else width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.23223 8.23223C7.51727 8.94719 7.08333 9.9462 7.08333 11.0417C7.08333 13.2326 8.80905 15 10.9167 15C12.0121 15 13.0111 14.5661 13.7261 13.8511M5.60606 5.60606C4.24752 6.62756 3.13846 8.05263 2.5 10C2.5 10 5.22727 15.4167 10 15.4167C11.3158 15.4167 12.5472 15.0769 13.6364 14.5M17.5 10C17.5 10 14.7727 4.58333 10 4.58333C9.50833 4.58333 9.0303 4.64583 8.57197 4.76282M2.5 2.5L17.5 17.5" stroke="#6B7280" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- 记住我选项 -->
        <div class="remember-me">
          <label class="checkbox-label">
            <input type="checkbox" v-model="form.remember" class="checkbox-input" />
            <span class="checkbox-custom"></span>
            <span class="checkbox-text">Remember me</span>
          </label>
        </div>

        <!-- 登录按钮 -->
        <button type="submit" class="login-button" :disabled="loading">
          <span v-if="!loading">Sign In</span>
          <span v-else class="loading-spinner">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 2.5V5M10 15V17.5M4.22607 4.22607L6.25 6.25M13.75 13.75L15.7739 15.7739M2.5 10H5M15 10H17.5M4.22607 15.7739L6.25 13.75M13.75 6.25L15.7739 4.22607" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            Signing in...
          </span>
        </button>

        <!-- 分隔线 -->
        <div class="divider">
          <span class="divider-text">or continue with</span>
        </div>

        <!-- 社交登录 -->
        <div class="social-login">
          <button type="button" class="social-button google">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18.1712 8.36792H17.5V8.33333H10V11.6667H14.7096C14.0225 13.6071 12.1762 15 10 15C7.23858 15 5 12.7614 5 10C5 7.23858 7.23858 5 10 5C11.2746 5 12.4342 5.48083 13.3171 6.26625L15.6742 3.90917C14.1858 2.52208 12.195 1.66667 10 1.66667C5.39792 1.66667 1.66667 5.39792 1.66667 10C1.66667 14.6021 5.39792 18.3333 10 18.3333C14.6021 18.3333 18.3333 14.6021 18.3333 10C18.3333 9.44125 18.2758 8.89583 18.1712 8.36792Z" fill="#FFC107"/>
              <path d="M2.62708 6.12125L5.36542 8.12958C6.10625 6.295 7.90042 5 10 5C11.2746 5 12.4342 5.48083 13.3171 6.26625L15.6742 3.90917C14.1858 2.52208 12.195 1.66667 10 1.66667C6.79917 1.66667 4.02333 3.47375 2.62708 6.12125Z" fill="#FF3D00"/>
              <path d="M10 18.3333C12.1525 18.3333 14.1083 17.5096 15.5871 16.17L13.0079 13.9875C12.1432 14.6452 11.0865 15.0009 10 15C7.8325 15 5.99208 13.6179 5.29875 11.6892L2.58125 13.7829C3.96125 16.4817 6.76125 18.3333 10 18.3333Z" fill="#4CAF50"/>
              <path d="M18.1712 8.36792H17.5V8.33333H10V11.6667H14.7096C14.3804 12.5902 13.7889 13.3972 13.0067 13.9879L13.0079 13.9871L15.5871 16.1696C15.4046 16.3354 18.3333 14.1667 18.3333 10C18.3333 9.44125 18.2758 8.89583 18.1712 8.36792Z" fill="#1976D2"/>
            </svg>
            <span>Continue with Google</span>
          </button>
          <button type="button" class="social-button github">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.5 15.8333C3.33333 17.0833 3.33333 14.1667 1.66667 13.75M13.3333 18.3333V15.1083C13.3646 14.711 13.3109 14.3115 13.1758 13.9365C13.0408 13.5615 12.8274 13.2195 12.55 12.9333C15.1667 12.6417 17.9167 11.65 17.9167 7.1C17.9165 5.93652 17.4689 4.81768 16.6667 3.975C17.0465 2.95708 17.0208 1.83198 16.595 0.833332C16.595 0.833332 15.6083 0.541666 13.3333 2.06667C11.4233 1.54905 9.41 1.54905 7.5 2.06667C5.225 0.541666 4.23833 0.833332 4.23833 0.833332C3.81254 1.83198 3.78678 2.95708 4.16667 3.975C3.35833 4.825 2.91083 5.95833 2.91667 7.13333C2.91667 11.6417 5.66667 12.6333 8.28333 12.9583C8.00917 13.2417 7.79792 13.5792 7.66333 13.95C7.52875 14.3208 7.47375 14.7167 7.5 15.1083V18.3333" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Continue with GitHub</span>
          </button>
        </div>

        <!-- 注册链接 -->
        <div class="register-link">
          Don't have an account? <a href="#" class="register-text">Sign up</a>
        </div>
      </form>
    </div>

    <!-- 右侧品牌区域 -->
    <div class="brand-section">
      <div class="brand-content">
        <h2 class="brand-title">Email Marketing Platform</h2>
        <p class="brand-description">
          Streamline your email campaigns with our powerful marketing tools and analytics dashboard.
        </p>
        <div class="features">
          <div class="feature">
            <div class="feature-icon">📈</div>
            <div>
              <h3 class="feature-title">Advanced Analytics</h3>
              <p class="feature-text">Track performance with real-time insights</p>
            </div>
          </div>
          <div class="feature">
            <div class="feature-icon">⚡</div>
            <div>
              <h3 class="feature-title">Fast Delivery</h3>
              <p class="feature-text">High deliverability rates with smart routing</p>
            </div>
          </div>
          <div class="feature">
            <div class="feature-icon">🔒</div>
            <div>
              <h3 class="feature-title">Secure & Compliant</h3>
              <p class="feature-text">GDPR compliant with enterprise-grade security</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = reactive({
  email: '',
  password: '',
  remember: false
})

const showPassword = ref(false)
const loading = ref(false)

const handleLogin = async () => {
  if (loading.value) return
  
  loading.value = true
  
  try {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // 登录成功，跳转到仪表板
    router.push('/dashboard')
  } catch (error) {
    console.error('Login failed:', error)
    // 这里可以添加错误处理逻辑
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  flex: 1;
  max-width: 480px;
  background: white;
  padding: 48px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.logo-section {
  text-align: center;
  margin-bottom: 40px;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 16px;
}

.logo-text {
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
}

.welcome-text {
  color: #6b7280;
  font-size: 16px;
  margin: 0;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.form-label {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
}

.forgot-password {
  font-size: 14px;
  color: #6366f1;
  text-decoration: none;
  transition: color 0.2s;
}

.forgot-password:hover {
  color: #4f46e5;
  text-decoration: underline;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 16px;
  color: #9ca3af;
}

.form-input {
  width: 100%;
  padding: 12px 16px 12px 44px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  color: #1f2937;
  background: white;
  transition: all 0.2s;
}

.form-input:focus {
  outline: none;
  border-color: #6366f1;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.form-input::placeholder {
  color: #9ca3af;
}

.password-toggle {
  position: absolute;
  right: 16px;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  color: #6b7280;
  display: flex;
  align-items: center;
  justify-content: center;
}

.password-toggle:hover {
  color: #4b5563;
}

.remember-me {
  display: flex;
  align-items: center;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
}

.checkbox-input {
  display: none;
}

.checkbox-custom {
  width: 16px;
  height: 16px;
  border: 2px solid #d1d5db;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.checkbox-input:checked + .checkbox-custom {
  background-color: #6366f1;
  border-color: #6366f1;
}

.checkbox-input:checked + .checkbox-custom::after {
  content: '✓';
  color: white;
  font-size: 12px;
}

.checkbox-text {
  font-size: 14px;
  color: #374151;
}

.login-button {
  padding: 14px;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.login-button:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
}

.login-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loading-spinner {
  display: flex;
  align-items: center;
  gap: 8px;
}

.loading-spinner svg {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 8px 0;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid #e5e7eb;
}

.divider-text {
  padding: 0 16px;
  font-size: 14px;
  color: #6b7280;
}

.social-login {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.social-button {
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: white;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.social-button:hover {
  background: #f9fafb;
  border-color: #9ca3af;
}

.social-button.google {
  color: #374151;
}

.social-button.github {
  color: #374151;
}

.social-button.github svg {
  color: #374151;
}

.register-link {
  text-align: center;
  font-size: 14px;
  color: #6b7280;
  margin-top: 8px;
}

.register-text {
  color: #6366f1;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s;
}

.register-text:hover {
  color: #4f46e5;
  text-decoration: underline;
}

.brand-section {
  flex: 1;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 48px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
}

.brand-content {
  max-width: 480px;
  color: white;
}

.brand-title {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 16px;
  line-height: 1.2;
}

.brand-description {
  font-size: 18px;
  line-height: 1.6;
  margin-bottom: 40px;
  opacity: 0.9;
}

.features {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.feature {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.feature-icon {
  font-size: 24px;
  flex-shrink: 0;
}

.feature-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 4px 0;
}

.feature-text {
  font-size: 14px;
  margin: 0;
  opacity: 0.8;
  line-height: 1.5;
}

/* 响应式设计 */
@media (min-width: 1024px) {
  .brand-section {
    display: flex;
  }
}

@media (max-width: 768px) {
  .login-container {
    flex-direction: column;
  }
  
  .login-card {
    padding: 32px 24px;
  }
  
  .brand-section {
    padding: 32px 24px;
  }
  
  .brand-title {
    font-size: 24px;
  }
  
  .brand-description {
    font-size: 16px;
  }
}

/* 暗色模式支持 */
@media (prefers-color-scheme: dark) {
  .login-card {
    background: #1f2937;
    color: #f9fafb;
  }
  
  .logo-text {
    color: #f9fafb;
  }
  
  .welcome-text {
    color: #d1d5db;
  }
  
  .form-label {
    color: #e5e7eb;
  }
  
  .form-input {
    background: #374151;
    border-color: #4b5563;
    color: #f9fafb;
  }
  
  .form-input::placeholder {
    color: #9ca3af;
  }
  
  .checkbox-text {
    color: #e5e7eb;
  }
  
  .social-button {
    background: #374151;
    border-color: #4b5563;
    color: #f9fafb;
  }
  
  .social-button:hover {
    background: #4b5563;
  }
  
  .register-link {
    color: #d1d5db;
  }
}
</style>