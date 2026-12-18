import { History, Info, Github } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

export default function Header({ onHome, open }) {
  return (
    <header className="masthead">
      <div className="nav-inner">
        <button className="logo" onClick={onHome} aria-label="盘搜首页">
          <img src="/icon.svg" width="46" height="46" alt="" />
          <span>PanSou</span>
        </button>
        <nav aria-label="快捷操作">
          <button onClick={() => open('history')} aria-label="搜索历史" aria-haspopup="dialog">
            <History /><span>搜索历史</span>
          </button>
          <button onClick={() => open('about')} aria-label="关于盘搜" aria-haspopup="dialog">
            <Info /><span>关于</span>
          </button>
          <i aria-hidden="true" />
          <a href="https://github.com/Fiz2Z/pansouweb" target="_blank" rel="noreferrer" aria-label="GitHub 项目仓库" title="GitHub">
            <Github />
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
