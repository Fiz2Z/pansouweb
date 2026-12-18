import { useId } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useDialogAccessibility } from '../hooks/useDialogAccessibility'
import './dialog.css'

export default function Dialog({ title, icon: Icon, children, onClose, actions, wide }) {
  const label = useId()
  const ref = useDialogAccessibility(true, onClose)
  return createPortal(
    <div className="overlay" onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <section ref={ref} role="dialog" aria-modal="true" aria-labelledby={label} tabIndex={-1}
        className={wide ? 'dialog wide' : 'dialog'}>
        <header>
          <h2 id={label}><Icon />{title}</h2>
          <button className="icon-btn" aria-label="关闭" onClick={onClose}><X size={20} /></button>
        </header>
        <div className="dialog-body">{children}</div>
        {actions && <footer>{actions}</footer>}
      </section>
    </div>,
    document.body
  )
}
