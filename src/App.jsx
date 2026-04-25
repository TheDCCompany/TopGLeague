import { useState, useRef, useCallback } from 'react'
import BottomNav from './components/BottomNav'
import Countdown from './components/Countdown'
import LeagueHistory from './components/LeagueHistory'
import Drafts from './components/Drafts'

export default function App() {
  const [activeTab, setActiveTab] = useState(0)
  const touchStartX = useRef(null)
  const touchStartY = useRef(null)
  const isHorizontalSwipe = useRef(false)

  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
    isHorizontalSwipe.current = false
  }, [])

  const handleTouchMove = useCallback((e) => {
    if (touchStartX.current === null) return
    const dx = Math.abs(e.touches[0].clientX - touchStartX.current)
    const dy = Math.abs(e.touches[0].clientY - touchStartY.current)
    if (dx > 8 || dy > 8) {
      isHorizontalSwipe.current = dx > dy * 1.4
    }
  }, [])

  const handleTouchEnd = useCallback(
    (e) => {
      if (!isHorizontalSwipe.current || touchStartX.current === null) return
      const dx = touchStartX.current - e.changedTouches[0].clientX
      const dy = Math.abs(touchStartY.current - e.changedTouches[0].clientY)
      if (Math.abs(dx) > 72 && Math.abs(dx) > dy * 1.4) {
        if (dx > 0) setActiveTab((t) => Math.min(t + 1, 2))
        else setActiveTab((t) => Math.max(t - 1, 0))
      }
      touchStartX.current = null
    },
    []
  )

  return (
    <div className="app">
      <div
        className="tabs-wrapper"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="tabs-slider"
          style={{ transform: `translateX(-${activeTab * 33.333}%)` }}
        >
          <div className="tab-pane">
            <Countdown />
          </div>
          <div className="tab-pane">
            <LeagueHistory />
          </div>
          <div className="tab-pane">
            <Drafts />
          </div>
        </div>
      </div>
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
