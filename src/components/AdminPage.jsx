import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import defaultConfig, { themes, iconOptions, socialPlatforms } from '../data/defaultConfig'
import { getIcon } from './icons'

// 生成唯一 ID
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}

// 从 localStorage 读取配置
function loadConfig() {
  try {
    const saved = localStorage.getItem('linkpage-config')
    if (saved) return JSON.parse(saved)
  } catch (e) { /* ignore */ }
  return JSON.parse(JSON.stringify(defaultConfig))
}

// 保存配置到 localStorage
function saveConfig(config) {
  localStorage.setItem('linkpage-config', JSON.stringify(config))
}

export default function AdminPage() {
  const [config, setConfig] = useState(() => loadConfig())
  const [activeTab, setActiveTab] = useState('profile') // profile | links | socials | theme
  const [editingLink, setEditingLink] = useState(null)   // 正在编辑的链接
  const [saved, setSaved] = useState(false)

  // 保存后 2 秒显示提示
  function handleSave() {
    saveConfig(config)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  // 自动保存
  useEffect(() => {
    const timer = setTimeout(() => saveConfig(config), 500)
    return () => clearTimeout(timer)
  }, [config])

  // ========== 个人资料编辑 ==========
  function updateProfile(field, value) {
    setConfig(prev => ({
      ...prev,
      profile: { ...prev.profile, [field]: value }
    }))
  }

  // ========== 链接编辑 ==========
  function addLink() {
    const newLink = { id: uid(), title: '', url: '', icon: 'link' }
    setEditingLink(newLink)
  }

  function saveLink(link) {
    if (link.id) {
      // 编辑已有链接
      setConfig(prev => ({
        ...prev,
        links: prev.links.map(l => l.id === link.id ? link : l)
      }))
    } else {
      // 新增链接
      setConfig(prev => ({
        ...prev,
        links: [...prev.links, { ...link, id: uid() }]
      }))
    }
    setEditingLink(null)
  }

  function deleteLink(id) {
    setConfig(prev => ({
      ...prev,
      links: prev.links.filter(l => l.id !== id)
    }))
  }

  function moveLink(id, direction) {
    setConfig(prev => {
      const links = [...prev.links]
      const idx = links.findIndex(l => l.id === id)
      if (idx === -1) return prev
      const newIdx = idx + direction
      if (newIdx < 0 || newIdx >= links.length) return prev
      ;[links[idx], links[newIdx]] = [links[newIdx], links[idx]]
      return { ...prev, links }
    })
  }

  // ========== 社交链接编辑 ==========
  function addSocial() {
    setConfig(prev => ({
      ...prev,
      socials: [...prev.socials, { id: uid(), platform: 'github', url: '' }]
    }))
  }

  function updateSocial(id, field, value) {
    setConfig(prev => ({
      ...prev,
      socials: prev.socials.map(s => s.id === id ? { ...s, [field]: value } : s)
    }))
  }

  function deleteSocial(id) {
    setConfig(prev => ({
      ...prev,
      socials: prev.socials.filter(s => s.id !== id)
    }))
  }

  // ========== 导出/导入 ==========
  function handleExport() {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'linkpage-config.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  function handleImport() {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = (e) => {
      const file = e.target.files[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = (ev) => {
        try {
          const imported = JSON.parse(ev.target.result)
          setConfig(imported)
          saveConfig(imported)
          alert('配置导入成功！')
        } catch (err) {
          alert('导入失败：JSON 格式错误')
        }
      }
      reader.readAsText(file)
    }
    input.click()
  }

  function handleReset() {
    if (window.confirm('确定要恢复默认配置吗？所有修改将丢失。')) {
      const reset = JSON.parse(JSON.stringify(defaultConfig))
      setConfig(reset)
      saveConfig(reset)
    }
  }

  const theme = themes.find(t => t.id === config.profile.theme) || themes[0]

  return (
    <div className="min-h-screen" style={{ background: `linear-gradient(135deg, ${theme.bgFrom}, ${theme.bgTo})` }}>
      {/* 顶栏 */}
      <header className="glass-card mx-4 mt-4 px-4 py-3 flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="text-sm font-medium flex items-center gap-1 opacity-60 hover:opacity-100 transition-opacity"
            style={{ color: theme.primary }}
            title="查看公开页面"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
            返回主页
          </Link>
          <h1 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
            ⚙️ 后台管理
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {saved && (
            <span className="text-xs text-green-600 font-medium animate-fade-in">
              ✓ 已保存
            </span>
          )}
          <button onClick={handleSave} className="btn-primary text-sm">保存</button>
        </div>
      </header>

      {/* 标签页导航 */}
      <nav className="mx-4 mt-4 flex gap-2 overflow-x-auto pb-1">
        {[
          { key: 'profile', label: '个人资料', icon: '👤' },
          { key: 'links', label: '链接管理', icon: '🔗' },
          { key: 'socials', label: '社交图标', icon: '🌐' },
          { key: 'theme', label: '主题外观', icon: '🎨' }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === tab.key
                ? 'bg-white text-gray-900 shadow-sm'
                : 'bg-white/40 text-gray-500 hover:bg-white/60'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>

      {/* 内容区 */}
      <main className="mx-4 mt-4 pb-8 max-w-2xl">
        {/* ===== 个人资料 ===== */}
        {activeTab === 'profile' && (
          <div className="glass-card p-6 space-y-4 animate-in">
            <h2 className="text-lg font-semibold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <span>👤</span> 个人资料
            </h2>

            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                显示名称
              </label>
              <input
                className="input-field"
                value={config.profile.name}
                onChange={e => updateProfile('name', e.target.value)}
                placeholder="输入你的名字"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                个人简介
              </label>
              <textarea
                className="input-field resize-none"
                rows={3}
                value={config.profile.bio}
                onChange={e => updateProfile('bio', e.target.value)}
                placeholder="一句话介绍自己..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                头像链接（可选，留空则显示首字母）
              </label>
              <input
                className="input-field"
                value={config.profile.avatar}
                onChange={e => updateProfile('avatar', e.target.value)}
                placeholder="https://example.com/avatar.jpg"
              />
              {config.profile.avatar && (
                <div className="mt-3 flex items-center gap-3">
                  <img
                    src={config.profile.avatar}
                    alt="预览"
                    className="w-12 h-12 rounded-full object-cover border-2"
                    style={{ borderColor: theme.primary }}
                    onError={(e) => { e.target.style.display = 'none' }}
                  />
                  <span className="text-xs opacity-50">头像预览</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ===== 链接管理 ===== */}
        {activeTab === 'links' && (
          <div className="space-y-3 animate-in">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                🔗 链接管理
              </h2>
              <button onClick={addLink} className="btn-primary text-sm py-1.5 px-3">
                + 添加链接
              </button>
            </div>

            <p className="text-xs opacity-50">
              拖拽排序或使用上下箭头调整顺序
            </p>

            {config.links.length === 0 && (
              <div className="glass-card p-8 text-center opacity-50">
                <p className="text-3xl mb-2">🔗</p>
                <p>还没有添加任何链接，点击上方按钮开始</p>
              </div>
            )}

            {config.links.map((link, idx) => (
              <div key={link.id} className="glass-card p-4 flex items-center gap-3 group">
                {/* 排序按钮 */}
                <div className="flex flex-col gap-0.5">
                  <button
                    onClick={() => moveLink(link.id, -1)}
                    disabled={idx === 0}
                    className="p-0.5 rounded hover:bg-gray-100 disabled:opacity-20 disabled:cursor-not-allowed"
                    title="上移"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 15l-6-6-6 6"/>
                    </svg>
                  </button>
                  <button
                    onClick={() => moveLink(link.id, 1)}
                    disabled={idx === config.links.length - 1}
                    className="p-0.5 rounded hover:bg-gray-100 disabled:opacity-20 disabled:cursor-not-allowed"
                    title="下移"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6"/>
                    </svg>
                  </button>
                </div>

                {/* 图标 */}
                <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-50 flex-shrink-0 opacity-60">
                  {getIcon(link.icon, 18)}
                </div>

                {/* 链接信息 */}
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate" style={{ color: 'var(--text-primary)' }}>
                    {link.title || '未命名链接'}
                  </div>
                  <div className="text-xs truncate opacity-40">{link.url || '未设置 URL'}</div>
                </div>

                {/* 操作按钮 */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setEditingLink(link)}
                    className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600"
                    title="编辑"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                  <button
                    onClick={() => deleteLink(link.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500"
                    title="删除"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="3 6 5 6 21 6"/>
                      <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ===== 链接编辑弹窗 ===== */}
        {editingLink && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={() => setEditingLink(null)}>
            <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl animate-in" onClick={e => e.stopPropagation()}>
              <h3 className="text-lg font-semibold mb-4">
                {config.links.find(l => l.id === editingLink.id) ? '编辑链接' : '添加链接'}
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-500">链接标题</label>
                  <input
                    className="input-field"
                    value={editingLink.title}
                    onChange={e => setEditingLink({ ...editingLink, title: e.target.value })}
                    placeholder="例如：我的 GitHub"
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-500">链接地址</label>
                  <input
                    className="input-field"
                    value={editingLink.url}
                    onChange={e => setEditingLink({ ...editingLink, url: e.target.value })}
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1 text-gray-500">图标</label>
                  <select
                    className="input-field"
                    value={editingLink.icon}
                    onChange={e => setEditingLink({ ...editingLink, icon: e.target.value })}
                  >
                    {iconOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <div className="mt-2 p-2 bg-gray-50 rounded-lg inline-block">
                    {getIcon(editingLink.icon, 20)}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-5">
                <button onClick={() => saveLink(editingLink)} className="btn-primary flex-1">
                  保存
                </button>
                <button onClick={() => setEditingLink(null)} className="btn-secondary flex-1">
                  取消
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ===== 社交图标 ===== */}
        {activeTab === 'socials' && (
          <div className="space-y-3 animate-in">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                🌐 社交图标
              </h2>
              <button onClick={addSocial} className="btn-primary text-sm py-1.5 px-3">
                + 添加社交链接
              </button>
            </div>

            {config.socials.length === 0 && (
              <div className="glass-card p-8 text-center opacity-50">
                <p className="text-3xl mb-2">🌐</p>
                <p>还没有添加社交链接</p>
              </div>
            )}

            {config.socials.map(social => (
              <div key={social.id} className="glass-card p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="opacity-60">{getIcon(social.platform, 20)}</span>
                    <select
                      className="text-sm font-medium bg-transparent border-none outline-none cursor-pointer"
                      value={social.platform}
                      onChange={e => updateSocial(social.id, 'platform', e.target.value)}
                    >
                      {socialPlatforms.map(p => (
                        <option key={p.value} value={p.value}>{p.label}</option>
                      ))}
                    </select>
                  </div>
                  <button
                    onClick={() => deleteSocial(social.id)}
                    className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500"
                    title="删除"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </div>
                <input
                  className="input-field"
                  value={social.url}
                  onChange={e => updateSocial(social.id, 'url', e.target.value)}
                  placeholder="输入链接地址..."
                />
              </div>
            ))}
          </div>
        )}

        {/* ===== 主题外观 ===== */}
        {activeTab === 'theme' && (
          <div className="glass-card p-6 space-y-4 animate-in">
            <h2 className="text-lg font-semibold flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <span>🎨</span> 主题外观
            </h2>
            <p className="text-sm opacity-50">选择一个你喜欢的配色方案</p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {themes.map(t => (
                <button
                  key={t.id}
                  onClick={() => {
                    updateProfile('theme', t.id)
                    handleSave()
                  }}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    config.profile.theme === t.id
                      ? 'border-gray-900 shadow-md scale-[1.02]'
                      : 'border-transparent hover:border-gray-200'
                  }`}
                  style={{ background: `linear-gradient(135deg, ${t.bgFrom}, ${t.bgTo})` }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="w-4 h-4 rounded-full"
                      style={{ background: t.primary }}
                    />
                    <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {t.name}
                    </span>
                  </div>
                  {config.profile.theme === t.id && (
                    <span className="text-xs font-medium px-1.5 py-0.5 rounded-full bg-black/10">
                      当前
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* 底部操作区 */}
      <footer className="mx-4 mb-8 max-w-2xl">
        <div className="glass-card p-4 flex flex-wrap gap-2">
          <button onClick={handleExport} className="btn-secondary text-sm py-1.5">
            📥 导出配置
          </button>
          <button onClick={handleImport} className="btn-secondary text-sm py-1.5">
            📤 导入配置
          </button>
          <button onClick={handleReset} className="btn-secondary text-sm py-1.5 text-red-500 border-red-200 hover:border-red-400">
            🔄 恢复默认
          </button>
          <Link
            to="/"
            target="_blank"
            className="btn-primary text-sm py-1.5 ml-auto"
          >
            👀 预览主页
          </Link>
        </div>
      </footer>
    </div>
  )
}
