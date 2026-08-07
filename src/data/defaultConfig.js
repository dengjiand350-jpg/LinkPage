// 默认配置数据，用户首次打开时的初始状态
const defaultConfig = {
  profile: {
    name: '你的名字',
    bio: '计算机科学与技术专业 · 热爱开源 · 正在求职中',
    avatar: '',
    theme: 'purple'
  },
  socials: [
    { id: 's1', platform: 'github', url: 'https://github.com/' },
    { id: 's2', platform: 'email', url: 'mailto:you@example.com' }
  ],
  links: [
    {
      id: 'l1',
      title: '我的 GitHub',
      url: 'https://github.com/',
      icon: 'github'
    },
    {
      id: 'l2',
      title: '我的博客',
      url: 'https://example.com',
      icon: 'blog'
    },
    {
      id: 'l3',
      title: '在线简历',
      url: 'https://example.com/resume',
      icon: 'resume'
    },
    {
      id: 'l4',
      title: '联系我',
      url: 'mailto:you@example.com',
      icon: 'email'
    }
  ]
}

// 预设主题色
export const themes = [
  { id: 'purple', name: '优雅紫', primary: '#7c3aed', hover: '#6d28d9', bgFrom: '#f5f3ff', bgTo: '#ede9fe' },
  { id: 'blue', name: '天空蓝', primary: '#2563eb', hover: '#1d4ed8', bgFrom: '#eff6ff', bgTo: '#dbeafe' },
  { id: 'green', name: '森林绿', primary: '#059669', hover: '#047857', bgFrom: '#ecfdf5', bgTo: '#d1fae5' },
  { id: 'orange', name: '暖阳橙', primary: '#ea580c', hover: '#c2410c', bgFrom: '#fff7ed', bgTo: '#ffedd5' },
  { id: 'pink', name: '樱花粉', primary: '#db2777', hover: '#be185d', bgFrom: '#fdf2f8', bgTo: '#fce7f3' },
  { id: 'dark', name: '暗夜黑', primary: '#6366f1', hover: '#4f46e5', bgFrom: '#0f172a', bgTo: '#1e293b' }
]

// 支持的链接图标类型
export const iconOptions = [
  { value: 'github', label: 'GitHub' },
  { value: 'twitter', label: 'Twitter / X' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'email', label: '邮箱' },
  { value: 'website', label: '网站' },
  { value: 'blog', label: '博客' },
  { value: 'resume', label: '简历' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'bilibili', label: 'B站' },
  { value: 'zhihu', label: '知乎' },
  { value: 'juejin', label: '掘金' },
  { value: 'wechat', label: '微信' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'link', label: '链接' }
]

// 社交平台选项
export const socialPlatforms = [
  { value: 'github', label: 'GitHub' },
  { value: 'twitter', label: 'Twitter / X' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'email', label: '邮箱' },
  { value: 'website', label: '个人网站' },
  { value: 'bilibili', label: 'B站' },
  { value: 'zhihu', label: '知乎' },
  { value: 'juejin', label: '掘金' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'instagram', label: 'Instagram' }
]

export default defaultConfig
