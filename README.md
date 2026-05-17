# JADEORA - Premium Jade Export Landing Page

一个豪华的 Jade 出口平台登陆页面，采用现代化设计、3D 交互效果和流畅动画。

## ✨ 功能特性

- 🎨 **现代化设计** - 黑色系豪华风格，带有动画粒子背景
- 🎬 **3D 交互** - 使用 Three.js 和 React Three Fiber 的实时 3D jade 模型
- ✨ **流畅动画** - Framer Motion 驱动的专业动画效果
- 📱 **响应式设计** - 完美适配桌面和移动设备
- 🚀 **高性能** - 使用 Vite 构建，快速开发和生产构建

## 🛠 技术栈

- **React 18.2** - UI 框架
- **Vite** - 现代化构建工具
- **Three.js** - 3D 图形库
- **@react-three/fiber** - React Three.js 渲染器
- **@react-three/drei** - Three.js 实用工具库
- **Framer Motion** - 动画库
- **Tailwind CSS** - 样式框架
- **ESLint** - 代码质量检查

## 📦 安装步骤

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

应用会自动在 `http://localhost:5173` 打开。

### 3. 构建生产版本

```bash
npm run build
```

### 4. 预览生产版本

```bash
npm run preview
```

### 5. 代码检查

```bash
npm run lint
```

## 📁 项目结构

```
.
├── index.html              # HTML 入口点
├── package.json            # 项目依赖配置
├── vite.config.js          # Vite 配置
├── tailwind.config.js      # Tailwind CSS 配置
├── postcss.config.js       # PostCSS 配置
├── .eslintrc.cjs           # ESLint 配置
├── .gitignore              # Git 忽略文件
└── src/
    ├── main.jsx            # React 应用入口
    ├── App.jsx             # 主应用组件
    └── index.css           # 全局样式
```

## 🎯 主要组件

### JadeModel
3D jade 模型组件，使用 Three.js 渲染。

```jsx
<Canvas>
  <JadeModel />
</Canvas>
```

### OryzoInspiredLandingPage
主登陆页面组件，包含所有部分：
- 导航栏
- Hero 部分
- 功能展示
- 产品展示
- 交互体验
- 客户评价
- CTA 部分
- 页脚

## 🎨 自定义

### 改变颜色主题

编辑 `tailwind.config.js` 中的颜色配置：

```js
theme: {
  extend: {
    colors: {
      // 在这里添加自定义颜色
    }
  }
}
```

### 修改内容

编辑 `src/App.jsx` 中的文本内容、标题和描述。

### 调整 3D 模型

在 `JadeModel` 组件中修改：

```jsx
<octahedronGeometry args={[2.2, 1]} /> // 改变几何参数
<MeshTransmissionMaterial
  thickness={1.2}      // 改变厚度
  roughness={0.08}     // 改变粗糙度
  ior={2.4}            // 改变折射率
/>
```

## 📊 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 🚀 部署

### Vercel (推荐)

```bash
npm install -g vercel
vercel
```

### GitHub Pages

```bash
npm run build
# 将 dist 文件夹上传到 GitHub Pages
```

## 📝 许可证

MIT License

## 👨‍💻 开发

```bash
# 开发模式
npm run dev

# 监听代码变化并自动刷新
# 页面会在保存文件时自动更新
```

## 🐛 常见问题

### Canvas 无法渲染?
确保已安装所有依赖：
```bash
npm install
```

### Three.js 版本错误?
确保使用兼容的 Three.js 版本：
```bash
npm install three@r128
```

### 性能问题?
- 减少粒子数量（修改 `[...Array(40)]`）
- 降低背景模糊效果
- 使用生产构建 `npm run build`

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**Made with ❤️ by JADEORA**
