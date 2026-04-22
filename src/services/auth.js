// 认证服务
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

export const authService = {
  // 模拟登录API
  async login(credentials) {
    // 这里应该是实际的API调用
    // 示例：const response = await fetch(`${API_BASE_URL}/auth/login`, {...})
    
    // 模拟API响应
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // 模拟验证
        if (credentials.email && credentials.password) {
          resolve({
            success: true,
            data: {
              token: 'mock-jwt-token-1234567890',
              user: {
                id: 1,
                email: credentials.email,
                name: credentials.email.split('@')[0],
                avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(credentials.email.split('@')[0])}&background=6366f1&color=fff`
              }
            },
            message: '登录成功'
          })
        } else {
          reject({
            success: false,
            error: '邮箱或密码不能为空'
          })
        }
      }, 1000) // 模拟网络延迟
    })
  },

  // 模拟登出
  async logout() {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user')
    localStorage.removeItem('isAuthenticated')
    return Promise.resolve({ success: true })
  },

  // 检查认证状态
  isAuthenticated() {
    return !!localStorage.getItem('isAuthenticated')
  },

  // 获取当前用户
  getCurrentUser() {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  },

  // 获取模拟用户数据（用于演示）
  getMockUser() {
    return {
      id: 1,
      email: 'john.doe@example.com',
      name: 'John Doe',
      avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff'
    }
  },

  // 设置认证信息
  setAuth(token, user) {
    localStorage.setItem('auth_token', token)
    localStorage.setItem('user', JSON.stringify(user))
    localStorage.setItem('isAuthenticated', 'true')
  },

  // 清除认证信息
  clearAuth() {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user')
    localStorage.removeItem('isAuthenticated')
  }
}

export default authService