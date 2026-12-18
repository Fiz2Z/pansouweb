import { ArrowUpRight, Info } from 'lucide-react'
import Dialog from './Dialog'

export default function AboutModal({ onClose }) {
  return (
    <Dialog title="关于盘搜" icon={Info} onClose={onClose}>
      <p>PanSou 聚合多个网盘和公开链接。点击搜索框左侧的筛选按钮可选择资源类型，搜索历史仅保存在当前浏览器中。</p>
      <dl className="about-list">
        <div><dt>原作者</dt><dd>Yuccc</dd></div>
        <div><dt>前端项目</dt><dd><a href="https://github.com/Fiz2Z/pansouweb" target="_blank" rel="noreferrer">PanSou Web <ArrowUpRight /></a></dd></div>
        <div><dt>搜索接口</dt><dd><a href="https://github.com/fish2018/pansou" target="_blank" rel="noreferrer">fish2018/pansou <ArrowUpRight /></a></dd></div>
      </dl>
    </Dialog>
  )
}
