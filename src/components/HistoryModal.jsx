import { History, Clock, Trash2, X } from 'lucide-react'
import Dialog from './Dialog'

export default function HistoryModal({ items, onChange, onSearch, onClose }) {
  return (
    <Dialog title="搜索历史" icon={History} onClose={onClose}
      actions={items.length > 0 && <button className="text-btn" onClick={() => onChange([])}><Trash2 />清空历史</button>}>
      {items.length === 0 && <p className="empty-history">暂无搜索历史</p>}
      {items.map(item => (
        <div key={item} className="history-row">
          <button onClick={() => onSearch(item)}><Clock size={16} /><span>{item}</span></button>
          <button className="icon-btn" aria-label={'删除 ' + item} onClick={() => onChange(items.filter(i => i !== item))}>
            <X size={16} />
          </button>
        </div>
      ))}
    </Dialog>
  )
}
