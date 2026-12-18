import { useState } from 'react'
import { Check, SlidersHorizontal } from 'lucide-react'
import Dialog from './Dialog'
import { drives, protocols } from '../cloudTypes'

export default function SettingsModal({ types, onApply, onClose, searching }) {
  const [draft, setDraft] = useState(types)

  function toggle(id) {
    setDraft(current => current.includes(id) ? current.filter(t => t !== id) : [...current, id])
  }

  function group(label, items) {
    const selected = items.every(([id]) => draft.includes(id))
    const ids = items.map(([id]) => id)
    return (
      <section className="filter-group">
        <div>
          <h3>{label}</h3>
          <button onClick={() => setDraft(selected
            ? draft.filter(id => !ids.includes(id))
            : [...new Set([...draft, ...ids])])}>
            {selected ? '取消全选' : '全选'}
          </button>
        </div>
        <div className="filter-options">
          {items.map(([id, name, color]) => (
            <button key={id} aria-pressed={draft.includes(id)} onClick={() => toggle(id)}>
              <i style={{ background: color }} />{name}
              {draft.includes(id) && <Check size={15} />}
            </button>
          ))}
        </div>
      </section>
    )
  }

  return (
    <Dialog title="选择资源类型" icon={SlidersHorizontal} wide onClose={onClose}
      actions={<>
        <button className="text-btn" onClick={() => setDraft([])}>重置</button>
        <button className="brand-button" onClick={() => onApply(draft)}>{searching ? '应用并搜索' : '确定'}</button>
      </>}>
      <p>{draft.length ? '已选 ' + draft.length + ' 种资源类型' : '未指定类型，将搜索全部资源'}</p>
      {group('网盘平台', drives)}
      {group('其他链接', protocols)}
    </Dialog>
  )
}
