const ClockIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 7 12 12 15 15" />
  </svg>
)

const TrophyIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2h12l-2 9a5 5 0 0 1-8 0L6 2z" />
    <path d="M5 2H3a2 2 0 0 0 0 4h2" />
    <path d="M19 2h2a2 2 0 0 1 0 4h-2" />
    <line x1="12" y1="15" x2="12" y2="19" />
    <line x1="9" y1="19" x2="15" y2="19" />
  </svg>
)

const PinIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const TABS = [
  { label: 'Countdown', Icon: ClockIcon },
  { label: 'History', Icon: TrophyIcon },
  { label: 'Drafts', Icon: PinIcon },
]

export default function BottomNav({ activeTab, onTabChange }) {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {TABS.map(({ label, Icon }, i) => (
        <button
          key={label}
          className={`nav-btn${activeTab === i ? ' active' : ''}`}
          onClick={() => onTabChange(i)}
          aria-label={label}
          aria-current={activeTab === i ? 'page' : undefined}
        >
          <span className="nav-icon">
            <Icon />
          </span>
          <span className="nav-label">{label}</span>
        </button>
      ))}
    </nav>
  )
}
