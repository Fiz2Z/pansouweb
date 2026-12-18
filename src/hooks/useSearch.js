import { useEffect, useState } from 'react'
import { searchNetdisk } from '../services/api'

function mergeGroups(groups, incoming) {
  const next = { ...groups }
  for (const [type, links] of Object.entries(incoming)) {
    if (!Array.isArray(links)) continue
    const unique = new Map((groups[type] || []).map(link => [link.url, link]))
    for (const link of links) {
      if (typeof link?.url === 'string' && link.url && !unique.has(link.url)) {
        unique.set(link.url, link)
      }
    }
    if (unique.size) next[type] = [...unique.values()]
  }
  return next
}

// Keep the first results usable while PanSou's slower sources finish.
export function useSearch(query) {
  const [state, setState] = useState({})

  useEffect(() => {
    if (!query) return
    const controller = new AbortController()
    const { signal } = controller
    let timer
    let groups = {}

    async function fetchRound(round) {
      try {
        const incoming = await searchNetdisk(query, signal)
        if (signal.aborted) return
        groups = mergeGroups(groups, incoming)
        const updating = round < 4 && Object.keys(groups).length > 0
        setState({ query, groups, updating })
        if (updating) timer = setTimeout(() => fetchRound(round + 1), 2000)
      } catch (error) {
        if (signal.aborted) return
        setState({ query, groups, error: round === 1 ? error.message : null })
      }
    }

    fetchRound(1)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [query])

  return state.query === query ? state : { loading: true }
}
