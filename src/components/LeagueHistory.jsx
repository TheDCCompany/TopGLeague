import { championships, leagueTimeline, originalMembers, expansionMembers, memories } from '../data'

function buildLeaderboard() {
  const map = {}
  championships.forEach(({ year, champion }) => {
    if (!map[champion]) map[champion] = { name: champion, count: 0, years: [] }
    map[champion].count++
    map[champion].years.push(year)
  })
  return Object.values(map).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
}

const RANK_DISPLAY = ['👑', '🥈', '🥉']

function ChampionshipSection() {
  const board = buildLeaderboard()
  return (
    <section className="lh-section">
      <div className="lh-section-header">
        <span>🏆</span>
        <h2>Championships</h2>
      </div>
      <div className="champions-list">
        {board.map((c, i) => (
          <div key={c.name} className={`champion-row${i === 0 ? ' champion-row--gold' : i === 1 ? ' champion-row--silver' : ''}`}>
            <span className="champion-rank">{i < 3 ? RANK_DISPLAY[i] : `#${i + 1}`}</span>
            <div className="champion-info">
              <span className="champion-name">{c.name}</span>
              <span className="champion-years">{c.years.join(' · ')}</span>
            </div>
            <div className="champion-count">
              <span className="champion-count-num">{c.count}</span>
              <span className="champion-count-label">{c.count === 1 ? 'Title' : 'Titles'}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function HistorySection() {
  return (
    <section className="lh-section">
      <div className="lh-section-header">
        <span>📅</span>
        <h2>League History</h2>
      </div>
      <div className="timeline">
        {/* Founding */}
        <div className="timeline-card">
          <div className="timeline-year">2010</div>
          <div className="timeline-body">
            <h3 className="timeline-title">League Founded</h3>
            <p className="timeline-text">
              The TopG Fantasy Football League was established with 7 founding members.
            </p>
            <div className="member-chips">
              {originalMembers.map((m) => (
                <span key={m} className="chip">{m}</span>
              ))}
            </div>
          </div>
        </div>

        {/* 2015 Expansion */}
        <div className="timeline-card">
          <div className="timeline-year">2015</div>
          <div className="timeline-body">
            <h3 className="timeline-title">League Expansion</h3>
            <p className="timeline-text">
              Three new managers join, expanding the league to 10 active teams.
            </p>
            <div className="member-chips">
              {expansionMembers.map((m) => (
                <span key={m} className="chip chip--new">{m}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Memorial */}
        <div className="timeline-card timeline-card--memorial">
          <div className="timeline-year">2018</div>
          <div className="timeline-body">
            <h3 className="timeline-title">In Memoriam: John Gahn</h3>
            <p className="timeline-text">
              John Gahn, a founding member and beloved part of our league, passed away following the 2017 season.
              Nathan Goldman joined in 2018 as his replacement. John remains a part of this league's story forever.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function MemoriesSection() {
  return (
    <section className="lh-section">
      <div className="lh-section-header">
        <span>📖</span>
        <h2>League Archive</h2>
      </div>
      <div className="memories-list">
        {memories.map((m, i) => (
          <div key={i} className="memory-card">
            <p className="memory-date">{m.date}</p>
            <h3 className="memory-title">{m.title}</h3>
            <p className="memory-text">{m.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function LeagueHistory() {
  return (
    <div className="league-history-page">
      <div className="page-hero">
        <h1 className="page-hero-title">League History</h1>
        <p className="page-hero-sub">Est. 2010 · {championships.length} Seasons</p>
      </div>
      <ChampionshipSection />
      <HistorySection />
      <MemoriesSection />
      <div className="page-bottom-spacer" />
    </div>
  )
}
