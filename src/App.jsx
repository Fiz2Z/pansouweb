import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import SearchForm from './components/SearchForm'
import SearchResults from './components/SearchResults'
import Discover from './components/Discover'
import SettingsModal from './components/SettingsModal'
import AboutModal from './components/AboutModal'
import HistoryModal from './components/HistoryModal'
import PWAInstallPrompt from './components/PWAInstallPrompt'
import { ThemeProvider } from './contexts/ThemeContext'
import { useSearch } from './hooks/useSearch'
import { useStoredList } from './hooks/useStoredList'

export default function App() {
  const [types, setTypes] = useStoredList('selectedCloudTypes')
  const [recent, setRecent] = useStoredList('pansou.recent')
  const [modal, setModal] = useState(null)
  const close = useCallback(() => setModal(null), [])
  const [keyword, setKeyword] = useState('')
  const [query, setQuery] = useState(null)
  const results = useSearch(query)

  useEffect(() => {
    const restore = () => {
      const previous = window.history.state?.pansou
      setQuery(previous || null)
      setKeyword(previous?.kw || '')
      if (previous) setTypes(previous.cloud_types)
      setModal(null)
    }
    restore()
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [setTypes])

  function search(value, filters = types) {
    const kw = value.trim()
    if (!kw) return
    const next = { kw, cloud_types: filters }
    // Keep a single results entry so Back always returns to discovery.
    if (query) window.history.replaceState({ pansou: next }, '')
    else window.history.pushState({ pansou: next }, '')
    setRecent(items => [kw, ...items.filter(item => item !== kw)].slice(0, 12))
    setKeyword(kw)
    setQuery(next)
    close()
    window.scrollTo(0, 0)
  }

  function goHome() {
    if (query) window.history.back()
    else setKeyword('')
    window.scrollTo(0, 0)
  }

  function applyTypes(selected) {
    setTypes(selected)
    close()
    if (query) search(keyword.trim() || query.kw, selected)
  }

  return (
    <ThemeProvider>
      <div className={query ? 'app results-page' : 'app home'}>
        <Header onHome={goHome} open={setModal} />
        <main>
          <SearchForm
            compact={!!query}
            keyword={keyword}
            onChange={setKeyword}
            types={types}
            onFilter={() => setModal('filters')}
            onSearch={search}
          />
          {query
            ? <SearchResults {...results} keyword={query.kw} onHome={goHome}
                onRetry={() => search(query.kw)} onFilter={() => setModal('filters')} />
            : <Discover onSearch={search} />}
        </main>
        <Footer />
        <PWAInstallPrompt />
        {modal === 'filters' && <SettingsModal types={types} onApply={applyTypes} onClose={close} searching={!!query} />}
        {modal === 'about' && <AboutModal onClose={close} />}
        {modal === 'history' && <HistoryModal items={recent} onChange={setRecent} onSearch={search} onClose={close} />}
      </div>
    </ThemeProvider>
  )
}
