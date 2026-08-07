import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import defaultConfig, { themes } from '../data/defaultConfig'
import { getIcon } from './icons'

// 从 localStorage 读取配置，没有则用默认配置
function loadConfig() {
  try {
    const saved = localStorage.getItem('linkpage-config')
    if (saved) return JSON.parse(saved)
  } catch (e) { /* ignore */ }
  return defaultConfig
}

export default function PublicPage() {
  const [config, setConfig] = useState(defaultConfig)

  useEffect(() => {
    setConfig(loadConfig())
  }, [])

  const theme = themes.find(t => t.id === config.profile.theme) || themes[0]

  // 应用主题 CSS 变量
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--primary', theme.primary)
    root.style.setProperty('--primary-hover', theme.hover)
    root.style.setProperty('--bg-from', theme.bgFrom)
    root.style.setProperty('--bg-to', theme.bgTo)
    root.style.setProperty('--shadow-color',
      theme.id === 'dark'
        ? 'rgba(99, 102, 241, 0.2)'
        : theme.primary + '20'
    )
  }, [theme])

  const isDark = theme.id === 'dark'
  const textColor = isDark ? 'text-white' : 'text-gray-900'
  const mutedColor = isDark ? 'text-gray-300' : 'text-gray-500'

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-10 md:py-16">
      {/* 头像 */}
      <div className="animate-in mb-4">
        {config.profile.avatar ? (
          <img
            src={config.profile.avatar}
            alt={config.profile.name}
            className="avatar-ring w-24 h-24 md:w-28 md:h-28 object-cover"
          />
        ) : (
          <div
            className="avatar-ring w-24 h-24 md:w-28 md:h-28 flex items-center justify-center text-3xl font-bold"
            style={{ background: theme.primary, color: 'white' }}
          >
            {config.profile.name.charAt(0)}
          </div>
        )}
      </div>

      {/* 名字和简介 */}
      <h1 className={`animate-in text-2xl md:text-3xl font-bold ${textColor} mb-2`}>
        {config.profile.name}
      </h1>
      <p className={`animate-in text-sm md:text-base ${mutedColor} mb-6 max-w-xs text-center leading-relaxed`}>
        {config.profile.bio}
      </p>

      {/* 社交图标行 */}
      {config.socials.length > 0 && (
        <div className="animate-in flex gap-3 mb-6">
          {config.socials.map(social => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 ${
                isDark
                  ? 'bg-white/10 hover:bg-white/20 text-white'
                  : 'bg-white/70 hover:bg-white text-gray-600 hover:text-gray-900'
              }`}
              style={{ boxShadow: `0 2px 8px ${theme.primary}20` }}
              title={social.platform}
            >
              <span className="text-lg">{getIcon(social.platform, 20)}</span>
            </a>
          ))}
        </div>
      )}

      {/* 链接卡片列表 */}
      <div className="w-full max-w-md space-y-3">
        {config.links.map((link, i) => (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-in glass-card flex items-center gap-3 px-5 py-4 w-full cursor-pointer"
            style={{ animationDelay: `${0.1 + i * 0.05}s` }}
          >
            <span className="text-xl flex-shrink-0">
              {getIcon(link.icon, 22)}
            </span>
            <span className={`font-medium text-sm ${textColor}`}>
              {link.title}
            </span>
            <span className="ml-auto">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M6 4L10 8L6 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={mutedColor}
                />
              </svg>
            </span>
          </a>
        ))}
      </div>

      {/* 空白状态 */}
      {config.links.length === 0 && (
        <div className={`animate-in text-center py-8 ${mutedColor}`}>
          <p className="text-4xl mb-2">🔗</p>
          <p>还没有添加链接</p>
          <Link
            to="/admin"
            className="inline-block mt-3 text-sm font-medium underline"
            style={{ color: theme.primary }}
          >
            去后台添加 →
          </Link>
        </div>
      )}

      {/* 页脚 */}
      <footer className={`mt-10 text-xs ${mutedColor} flex items-center gap-1`}>
        <span>Made with</span>
        <Link
          to="/admin"
          className="font-medium hover:underline"
          style={{ color: theme.primary }}
        >
          LinkPage
        </Link>
      </footer>
    </div>
  )
}
