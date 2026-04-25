import { useState, useEffect } from 'react'
import { DRAFT_DATE, COUNTDOWN_PHOTO } from '../data'

function getTimeLeft() {
  const diff = DRAFT_DATE - Date.now()
  if (diff <= 0) return null
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  }
}

const pad = (n) => String(n).padStart(2, '0')

export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const pageStyle = COUNTDOWN_PHOTO
    ? { backgroundImage: `url('${COUNTDOWN_PHOTO}')`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : {}

  return (
    <div className="countdown-page" style={pageStyle}>
      <div className="countdown-overlay" />
      <div className="countdown-content">
        <p className="countdown-league-name">🏈 TopG League</p>

        <h1 className="countdown-heading">Draft Countdown</h1>

        {time ? (
          <>
            <div className="countdown-primary">
              <span className="countdown-big-num">{time.days}</span>
              <span className="countdown-big-label">DAYS</span>
            </div>

            <div className="countdown-hms">
              <div className="countdown-unit">
                <span className="countdown-unit-num">{pad(time.hours)}</span>
                <span className="countdown-unit-label">HRS</span>
              </div>
              <span className="countdown-sep">:</span>
              <div className="countdown-unit">
                <span className="countdown-unit-num">{pad(time.minutes)}</span>
                <span className="countdown-unit-label">MIN</span>
              </div>
              <span className="countdown-sep">:</span>
              <div className="countdown-unit">
                <span className="countdown-unit-num">{pad(time.seconds)}</span>
                <span className="countdown-unit-label">SEC</span>
              </div>
            </div>
          </>
        ) : (
          <div className="countdown-arrived">
            <span className="countdown-arrived-icon">🏆</span>
            <p className="countdown-arrived-text">Draft Weekend is Here!</p>
          </div>
        )}

        <div className="countdown-divider" />

        <p className="countdown-subtitle">Until New Braunfels Draft Weekend</p>
        <p className="countdown-date-info">Saturday · August 8, 2026 · New Braunfels, TX</p>
      </div>
    </div>
  )
}
