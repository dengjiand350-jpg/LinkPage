# LinkPage

开源的个人链接聚合页生成器。在一个页面集中展示你的所有社交媒体和个人链接，类似 Linktree，但完全开源、免费、自托管。

## 功能

- 可视化后台编辑：头像、名字、简介、链接，无需写代码
- 6 种预设主题色一键切换
- 数据保存在浏览器本地（localStorage），无需服务器
- 配置一键导出/导入 JSON 文件
- 14 种内置 SVG 图标（GitHub、B站、知乎、掘金等）
- 移动端、平板、桌面端完美适配

## 技术栈

React 18 + Vite 5 + Tailwind CSS 3 + React Router 6

## 本地运行

```bash
npm install
npm run dev        # 开发模式，http://localhost:5173
npm run build      # 生产构建，输出到 dist/
```

## 使用方法

浏览器打开后：

- `http://localhost:5173/` → 公开主页（别人看到的链接页）
- `http://localhost:5173/#/admin` → 管理后台（编辑个人资料、链接、主题）

### 输入：管理后台填写内容

在后台中填入个人资料和链接，例如：

```
个人资料：
  名称：张三
  简介：后端开发 | 开源爱好者 | 2026届应届生

链接：
  1. GitHub → https://github.com/zhangsan
  2. 博客   → https://zhangsan.dev
  3. 简历   → https://zhangsan.dev/resume.pdf
  4. 掘金   → https://juejin.cn/user/xxx
```

### 输出：公开页面效果

```
┌──────────────────────────┐
│                          │
│         [头像]           │
│                          │
│         张 三            │
│  后端开发 | 开源爱好者    │
│                          │
│  [🐙] [✉]               │  ← 社交图标
│                          │
│  ┌────────────────────┐  │
│  │  🔗  GitHub        │  │
│  └────────────────────┘  │
│  ┌────────────────────┐  │
│  │  📝  博客          │  │
│  └────────────────────┘  │
│  ┌────────────────────┐  │
│  │  📄  简历          │  │
│  └────────────────────┘  │
│                          │
│    Made with LinkPage    │
└──────────────────────────┘
```

## 导出配置示例

点击后台「导出配置」按钮，得到 `linkpage-config.json`：

```json
{
  "profile": {
    "name": "张三",
    "bio": "后端开发 | 开源爱好者 | 2026届应届生",
    "avatar": "",
    "theme": "purple"
  },
  "socials": [
    { "id": "s1", "platform": "github", "url": "https://github.com/zhangsan" }
  ],
  "links": [
    { "id": "l1", "title": "GitHub", "url": "https://github.com/zhangsan", "icon": "github" },
    { "id": "l2", "title": "博客", "url": "https://zhangsan.dev", "icon": "blog" },
    { "id": "l3", "title": "简历", "url": "https://zhangsan.dev/resume.pdf", "icon": "resume" }
  ]
}
```

导入配置即可恢复或迁移所有数据。

## 部署

构建后 `dist/` 目录为纯静态文件，可部署到任意静态托管服务：

- Vercel：导入 GitHub 仓库，自动部署
- GitHub Pages：将 `dist/` 内容推送到 `gh-pages` 分支
- Netlify：拖放 `dist/` 文件夹即可

## 许可证

MIT License
