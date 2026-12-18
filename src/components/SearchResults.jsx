import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowUp, Check, ChevronDown, Copy, ExternalLink, KeyRound, Loader2, SearchX, WifiOff } from 'lucide-react'
import { cloud, protocols } from '../cloudTypes'
import './results.css'

function formatDate(value) {
  const date = new Date(value)
  return value && date.getFullYear() > 1 ? date.toLocaleDateString('zh-CN') : ''
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text)
  const input = document.createElement('textarea')
  input.value = text
  input.style.cssText = 'position:fixed;left:-9999px'
  document.body.appendChild(input)
  try {
    input.select()
    if (!document.execCommand('copy')) throw new Error('Copy failed')
  } finally {
    input.remove()
  }
}

function CopyButton({ value, password }) {
  const [status, setStatus] = useState('')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await copyText(value)
      setStatus('已复制')
    } catch {
      setStatus('复制失败')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus(''), 1800)
  }

  const Icon = status === '已复制' ? Check : password ? KeyRound : Copy
  return (
    <button onClick={copy} aria-live="polite" title={value}>
      <Icon />{status || (password ? '提取码 ' + value : '复制链接')}
    </button>
  )
}

function Resource({ link, type }) {
  const openable = !protocols.some(([id]) => id === type) && /^https?:\/\//i.test(link.url)
  const title = link.note || link.work_title || link.url
  const date = formatDate(link.datetime)
  return (
    <article className="resource">
      <div>
        <h3>{title}</h3>
        <p>
          <span style={{ color: cloud(type).color }}>●</span> {cloud(type).name}
          {date && <time>{date}</time>}
        </p>
      </div>
      <div className="resource-actions">
        {link.password && <CopyButton value={link.password} password />}
        <CopyButton value={link.url} />
        {openable && <a href={link.url} rel="noopener noreferrer" target="_blank">直达<ExternalLink /></a>}
      </div>
    </article>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight)
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return visible && (
    <button className="icon-btn back-top" aria-label="回到顶部" onClick={() => window.scrollTo(0, 0)}>
      <ArrowUp size={20} />
    </button>
  )
}

function ResultList({ groups }) {
  const [filter, setFilter] = useState('')
  const [limit, setLimit] = useState(20)
  const entries = Object.entries(groups)
  const total = entries.reduce((sum, [, links]) => sum + links.length, 0)
  const visible = filter ? [[filter, groups[filter]]] : entries
  const rows = visible.flatMap(([type, links]) => links.map(link => ({ type, link })))

  function tab(type, label, count) {
    return (
      <button key={type} aria-pressed={type === filter} onClick={() => { setFilter(type); setLimit(20) }}>
        {label} <span>{count}</span>
      </button>
    )
  }

  return (
    <>
      <div className="result-tabs" role="group" aria-label="按资源类型查看">
        {tab('', '全部', total)}
        {entries.map(([type, links]) => tab(type, cloud(type).name, links.length))}
      </div>
      <div className="resource-list">
        {rows.slice(0, limit).map(({ type, link }) => <Resource key={type + link.url} link={link} type={type} />)}
      </div>
      {rows.length > limit &&
        <button className="load-more text-btn" onClick={() => setLimit(limit + 20)}>
          加载更多（剩余 {rows.length - limit} 条）<ChevronDown />
        </button>}
      <BackToTop />
    </>
  )
}

export default function SearchResults({ keyword, groups, error, loading, updating, onHome, onRetry, onFilter }) {
  return (
    <section className="results wrap">
      <button className="text-btn" onClick={onHome}><ArrowLeft />返回首页</button>
      <div className="section-heading">
        <h1>“{keyword}” 的搜索结果</h1>
        {(loading || updating) && <span role="status"><Loader2 className="animate-spin" />{loading ? '正在搜索' : '正在补充结果'}</span>}
      </div>
      {loading ? (
        <div className="skeleton animate-pulse" aria-hidden="true">
          {[1, 2, 3].map(key => <div key={key} />)}
        </div>
      ) : error || !Object.keys(groups).length ? (
        <div className="feedback" role={error ? 'alert' : 'status'}>
          {error ? <WifiOff /> : <SearchX />}
          <h2>{error ? '搜索未完成' : '暂无匹配资源'}</h2>
          <p>{error || '试试更简短的关键词，或调整资源类型。'}</p>
          <button className="brand-button" onClick={error ? onRetry : onFilter}>
            {error ? '重新搜索' : '调整筛选'}
          </button>
        </div>
      ) : <ResultList groups={groups} />}
    </section>
  )
}
