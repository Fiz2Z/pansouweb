import { useCallback, useState } from 'react'
import { ArrowUpRight, Compass, RefreshCw, Search } from 'lucide-react'
import Dialog from './Dialog'

const topics = [
  ['科幻电影', ['星际穿越', '流浪地球', '沙丘', '火星救援', '降临', '银翼杀手 2049']],
  ['国漫精选', ['凡人修仙传', '斗破苍穹', '一人之下', '雾山五行', '中国奇谭', '灵笼']],
  ['自然纪录片', ['地球脉动', '蓝色星球', '我们的星球', '冰冻星球', '七个世界 一个星球', '绿色星球']],
  ['无损音乐', ['华语金曲 无损', '古典音乐 FLAC', '爵士乐 无损', '电影原声 FLAC', '钢琴曲 无损', '民谣 无损']],
  ['动画电影', ['心灵奇旅', '机器人总动员', '疯狂动物城', '飞屋环游记', '千与千寻', '寻梦环游记']],
  ['旅行摄影', ['风光摄影教程', '旅行摄影', '航拍教程', '手机摄影', '摄影后期', '构图教程']],
  ['经典文学', ['四大名著', '鲁迅全集', '世界名著', '唐诗三百首', '宋词三百首', '中国古典文学']],
  ['高清壁纸', ['城市夜景壁纸', '4K 风景壁纸', '手机壁纸', '动漫壁纸', '极简桌面壁纸', '动态壁纸']]
]

export default function Discover({ onSearch }) {
  const [offset, setOffset] = useState(0)
  const [active, setActive] = useState(null)
  const close = useCallback(() => setActive(null), [])
  return (
    <section className="discover wrap" aria-labelledby="discover-title">
      <div className="section-heading">
        <h2 id="discover-title"><Compass />精选专题</h2>
        <button className="text-btn" onClick={() => setOffset(offset ? 0 : 4)}><RefreshCw />换一批</button>
      </div>
      <div className="topics">
        {topics.slice(offset, offset + 4).map(([name, terms], index) => (
          <button key={name} className="topic" aria-haspopup="dialog" onClick={() => setActive({ name, terms })}>
            <span className="topic-art" style={{
              backgroundPosition: (index % 2) * 100 + '% ' + Math.floor((index + offset) / 2) * 100 / 3 + '%'
            }} />
            <strong>{name}</strong><ArrowUpRight size={20} />
          </button>
        ))}
      </div>
      {active && (
        <Dialog title={active.name} icon={Compass} onClose={close}>
          {active.terms.map(term => (
            <button key={term} className="topic-query" onClick={() => { close(); onSearch(term) }}>
              {term}<Search size={17} />
            </button>
          ))}
        </Dialog>
      )}
    </section>
  )
}
