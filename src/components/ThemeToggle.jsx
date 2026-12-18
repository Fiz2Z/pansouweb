import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'

export default function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme()
  const label = isDark ? '切换到浅色模式' : '切换到深色模式'
  return (
    <button onClick={toggleTheme} title={label} aria-label={label}>
      {isDark ? <Sun /> : <Moon />}
    </button>
  )
}
