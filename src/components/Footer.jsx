import { useEffect, useState } from 'react'
import { checkApiHealth } from '../services/api'

export default function Footer() {
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    let controller
    async function check() {
      if (document.hidden) return
      controller?.abort()
      controller = new AbortController()
      const { signal } = controller
      const online = await checkApiHealth(signal).catch(() => false)
      if (!signal.aborted) setStatus(online ? 'online' : 'offline')
    }

    check()
    document.addEventListener('visibilitychange', check)
    window.addEventListener('online', check)
    return () => {
      controller?.abort()
      document.removeEventListener('visibilitychange', check)
      window.removeEventListener('online', check)
    }
  }, [])

  return (
    <footer className="site-footer wrap">
      <a href="https://github.com/fish2018/pansou" target="_blank" rel="noreferrer">Powered by PanSou</a>
      <p>仅提供公开资源的搜索服务，不存储任何文件</p>
      <span className={'health ' + status}>
        {{ checking: '连接中', online: '服务正常', offline: '服务未连接' }[status]}
      </span>
    </footer>
  )
}
