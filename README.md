# Email Marketing SaaS Dashboard

基于 Vue 3 的邮件营销 SaaS 仪表板，包含完整的分析界面和响应式设计，以及现代化的登录页面。

## 项目结构

```
email-dashboard-repo/
├── EmailMarketingDashboard.vue  # 主仪表板组件
├── App.vue                      # 应用入口组件（已更新支持路由）
├── index.html                   # HTML 模板
├── package.json                 # 项目依赖
├── vite.config.js               # 构建配置
├── src/
│   ├── main.js                  # Vue 应用入口（已更新支持路由）
│   ├── router/
│   │   └── index.js            # 路由配置
│   ├── views/
│   │   └── LoginView.vue       # 登录页面视图
│   ├── components/
│   │   └── auth/
│   │       └── WebLoginPage.vue # 登录页面组件
│   └── services/
│       └── auth.js             # 认证服务
└── README.md                    # 项目说明
```

## 功能特性

### 🔐 登录页面（新增）
- **现代化设计**：左右分栏布局，渐变背景
- **响应式设计**：适配桌面、平板和移动设备
- **表单验证**：邮箱格式验证、必填字段检查
- **密码显示/隐藏**：可切换密码可见性
- **社交登录**：Google和GitHub登录选项
- **记住我功能**：30天自动登录
- **错误处理**：友好的错误提示
- **路由保护**：认证状态检查

### 📊 数据概览
- 打开率、点击率、订阅者、退信率四个关键指标卡片
- 每个卡片包含趋势变化和可视化图表

### 📈 性能分析
- 时间筛选功能（7天、30天、90天、1年）
- 打开率与点击率对比趋势图
- 颜色编码的图例说明

### 📋 营销活动管理
- 最近营销活动列表
- 活动状态标识（进行中、已完成、已暂停）
- 打开率和点击率数据展示

### 👥 受众细分
- 饼图展示用户分组
- 活跃订阅者、高参与用户、新线索、不活跃用户
- 百分比分布和颜色标识

### ⚡ 快速操作
- 创建报告
- 添加细分
- 查看洞察
- 设置

## 技术栈

- **Vue 3** - Composition API (`<script setup>` 语法)
- **Vue Router 4** - 客户端路由管理
- **Vite** - 现代构建工具
- **纯 CSS** - 无 UI 框架依赖，使用CSS变量设计系统
- **响应式设计** - 支持移动端、平板和桌面
- **本地存储** - 使用localStorage进行用户状态管理

## 安装和运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

开发服务器将在 `http://localhost:3000` 启动。

### 路由说明
- 访问 `http://localhost:3000/` 进入仪表板（需要登录）
- 访问 `http://localhost:3000/login` 进入登录页面
- 未登录用户访问根路径会自动重定向到登录页
- 已登录用户访问登录页会自动重定向到仪表板

### 测试账号
使用以下测试账号进行登录：
- 邮箱：任意有效的邮箱格式（如 test@example.com）
- 密码：任意非空密码

## 设计特点

- **现代渐变色彩** - 紫色/蓝色/粉色/绿色主题
- **平滑动画** - 悬停效果和过渡动画
- **卡片式布局** - 优雅的阴影和圆角
- **响应式适配** - 自适应不同屏幕尺寸
- **交互反馈** - 按钮和卡片悬停效果

## 自定义配置

### 修改颜色主题
在 `EmailMarketingDashboard.vue` 中修改 CSS 变量：

```css
:root {
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}
```

在 `WebLoginPage.vue` 中修改登录页面颜色主题：

```css
:root {
  --primary: #6366f1;           /* 主色调 */
  --primary-hover: #4f46e5;     /* 悬停状态 */
  --gray-50: #f9fafb;           /* 背景色 */
  /* ... 其他变量 */
}
```

### 配置路由
在 `src/router/index.js` 中修改路由配置：

```javascript
const routes = [
  {
    path: '/',
    name: 'Dashboard',
    component: EmailMarketingDashboard,
    meta: { requiresAuth: true }  // 需要认证
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
    meta: { requiresAuth: false }  // 不需要认证
  }
]
```

### 配置认证服务
在 `src/services/auth.js` 中修改API端点：

```javascript
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

// 修改为实际的API调用
async login(credentials) {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  })
  // ... 处理响应
}
```

### 添加新功能
1. 在 `campaigns` 数组中添加新的营销活动数据
2. 在 `segments` 数组中添加新的受众细分
3. 在 `actions-grid` 中添加新的快速操作按钮
4. 在 `WebLoginPage.vue` 中添加新的社交登录选项

## 浏览器支持

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 许可证

MIT