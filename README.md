# 🎎 AI 财神赐福 - Next.js 版本

一个基于 Next.js 的 AI 财神赐福应用，为用户提供个性化的祝福和人生建议。

## ✨ 功能特色

### 🎯 核心功能
- **个性化输入**：用户提供当前状态、近期目标、心情评分
- **AI 智能分析**：基于用户信息生成定制化祝福
- **财神动画**：生动的财神角色动画效果
- **打字机效果**：祝福内容逐字显示，增加仪式感
- **粒子特效**：金色粒子飘落，营造神秘氛围

### 🎨 视觉设计
- **中国风配色**：红金配色方案，传统节日氛围
- **响应式布局**：完美适配桌面和移动设备
- **动画效果**：浮动、发光、旋转等多种动画
- **背景特效**：渐变背景 + 粒子系统

### 🔧 技术架构
- **前端框架**：Next.js 14 + TypeScript
- **样式方案**：Tailwind CSS
- **状态管理**：React Hooks
- **API 设计**：Next.js API Routes
- **动画效果**：CSS 动画 + React 状态

## 🚀 快速开始

### 安装依赖
```bash
cd next-god-of-wealth
npm install
```

### 启动开发服务器
```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本
```bash
npm run build
npm start
```

## 📁 项目结构

```
next-god-of-wealth/
├── src/
│   ├── app/
│   │   ├── api/caishen/          # API 路由
│   │   ├── globals.css           # 全局样式
│   │   ├── layout.tsx            # 根布局
│   │   └── page.tsx              # 主页面
│   └── components/
│       ├── CaishenAnimation.tsx  # 财神动画组件
│       ├── CaishenForm.tsx       # 输入表单组件
│       ├── CaishenResult.tsx     # 结果显示组件
│       └── ParticleEffect.tsx    # 粒子效果组件
├── public/                       # 静态资源
├── tailwind.config.js           # Tailwind 配置
├── tsconfig.json                # TypeScript 配置
└── package.json                 # 项目配置
```

## 🎮 使用说明

### 1. 填写个人信息
- **当前状态**：选择 忙/累/顺
- **近期目标**：选择 晋升/项目/赚钱/学习
- **心情评分**：1-5 分评价今日心情

### 2. 获取财神祝福
点击"请财神赐福"按钮，财神将为您生成：
- **财神赐福**：温暖有力的祝福语
- **今日财运解读**：理性的现状分析
- **财神建议**：具体可执行的建议

### 3. 分享和保存
- 复制祝福内容到剪贴板
- 重新祈福获取新的建议

## 🔌 AI 接入说明

当前版本使用模拟数据，如需接入真实 AI：

1. 在 `src/app/api/caishen/route.ts` 中找到注释的 AI 接入代码
2. 替换为您的 AI API 配置
3. 设置相应的环境变量

支持的 AI 平台：
- OpenAI GPT
- Azure OpenAI
- 其他兼容 OpenAI 格式的 API

## 🎨 自定义配置

### 修改财神祝福模板
编辑 `src/app/api/caishen/route.ts` 中的 `generateCaishenBlessing` 函数。

### 调整视觉效果
- 颜色配置：`tailwind.config.js`
- 动画效果：`src/app/globals.css`
- 组件样式：各组件文件中的 className

### 添加新功能
- 新增输入选项：修改 `CaishenForm.tsx`
- 扩展祝福类型：更新 API 逻辑
- 增加动画效果：编辑相关组件

## 📱 移动端适配

项目已完全适配移动设备：
- 响应式布局自动调整
- 触摸友好的交互设计
- 优化的动画性能

## 🔒 隐私说明

- 用户输入数据仅用于生成祝福
- 不存储个人信息
- 不进行数据追踪

## 📄 许可证

MIT License - 可自由使用和修改

---

🎊 愿财神保佑您，万事如意！🎊