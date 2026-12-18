import { useEffect, useState } from 'react'

export function useStoredList(key) {
  const [list, setList] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key))
      if (Array.isArray(saved)) return saved.filter(item => typeof item === 'string' && item.trim())
    } catch {
      // Storage may be unavailable in private browsing.
    }
    return []
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(list))
    } catch {
      // Keep the in-memory list usable.
    }
  }, [key, list])
  return [list, setList]
}
