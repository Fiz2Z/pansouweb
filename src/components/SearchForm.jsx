import { useRef } from 'react'
import { ChevronDown, Layers, Search, X } from 'lucide-react'
import { cloud } from '../cloudTypes'

const suggestions = ['庆余年', '凡人修仙传', '周杰伦', '英语四级', '4K 壁纸']

function HeroTitle() {
  return (
    <div className="headline">
      <h1>全网资源，<span>一搜即达
        <svg viewBox="0 0 230 15" aria-hidden="true">
          <path d="M2 13Q104 -7 224 7Q230 9 226 12Q137 4 2 15Z" fill="currentColor" />
        </svg>
      </span></h1>
      <svg className="flight" viewBox="0 0 220 112" fill="none" aria-hidden="true">
        <path d="M4 101C73 107 116 57 82 50C49 43 61 118 152 50" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" strokeLinecap="round" />
        <path d="M122 22 215 5 175 70 154 41Z" fill="#fff" />
        <path d="M154 41 215 5 148 35 147 58Z" fill="#99c2f8" />
        <path d="M147 58 154 41 161 51Z" fill="#649ce8" />
        <path d="M154 41 215 5 175 70Z" fill="#e6f3ff" />
      </svg>
      <p>聚合多平台网盘与磁力链接，轻松找到你想要的资源</p>
    </div>
  )
}

export default function SearchForm({ compact, types, keyword, onChange, onFilter, onSearch }) {
  const input = useRef(null)
  const scope = !types.length ? '全部类型' : types.length === 1 ? cloud(types[0]).name : '已选 ' + types.length + ' 项'

  function submit(event) {
    event.preventDefault()
    if (!keyword.trim()) return input.current.focus()
    input.current.blur()
    onSearch(keyword)
  }

  return (
    <section className="hero" aria-label="网盘资源搜索">
      {!compact && <HeroTitle />}
      <form className="search-bar" role="search" onSubmit={submit}>
        <button type="button" onClick={onFilter} className={'scope' + (types.length ? ' selected' : '')}
          aria-haspopup="dialog" aria-label={'筛选资源类型，' + scope}>
          <Layers size={19} /><span>{scope}</span><ChevronDown size={16} />
        </button>
        <input ref={input} type="text" enterKeyHint="search" autoComplete="off"
          value={keyword} aria-label="搜索关键词" placeholder="输入关键词搜索资源…"
          onChange={e => onChange(e.target.value)} />
        {keyword && <button type="button" aria-label="清空关键词" className="icon-btn"
          onClick={() => { onChange(''); input.current.focus() }}><X size={18} /></button>}
        <button className="brand-button submit" aria-label="搜索"><Search size={21} /><span>搜索</span></button>
      </form>
      {!compact && (
        <div className="suggestions">
          <span>试试搜</span>
          {suggestions.map(term => <button key={term} onClick={() => onSearch(term)}>{term}</button>)}
        </div>
      )}
    </section>
  )
}
