import { useState } from 'react'
import { createPortal } from 'react-dom'
import { drafts } from '../data'

function Lightbox({ src, alt, onClose }) {
  return createPortal(
    <div className="lightbox" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close">✕</button>
      <img
        src={src}
        alt={alt}
        className="lightbox-img"
        onClick={(e) => e.stopPropagation()}
      />
    </div>,
    document.body
  )
}

export default function Drafts() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <div className="drafts-page">
      <div className="page-hero">
        <h1 className="page-hero-title">Draft Archive</h1>
        <p className="page-hero-sub">Every location. Every memory.</p>
      </div>

      <div className="drafts-list">
        {drafts.map((draft) => (
          <div key={draft.year} className={`draft-card${draft.upcoming ? ' draft-card--upcoming' : ''}`}>
            <div
              className={`draft-visual${draft.photo ? ' draft-visual--clickable' : ''}`}
              style={draft.photo ? undefined : { background: draft.gradient }}
              onClick={draft.photo ? () => setLightbox({ src: draft.photo, alt: `${draft.year} draft in ${draft.city}` }) : undefined}
            >
              {draft.photo ? (
                <img src={draft.photo} alt={`${draft.year} draft in ${draft.city}`} className="draft-photo-img" />
              ) : (
                <div className="draft-photo-hint">
                  <span>📸</span>
                  <span className="draft-photo-label">{draft.upcoming ? 'Photo coming soon' : 'Add photo'}</span>
                </div>
              )}
              {draft.upcoming && <span className="draft-badge-upcoming">UPCOMING</span>}
              <div className="draft-year-overlay">{draft.year}</div>
              {draft.photo && <span className="draft-expand-hint">tap to expand</span>}
            </div>

            <div className="draft-info">
              <div className="draft-meta-row">
                <span className="draft-city">{draft.city}</span>
                {draft.date && <span className="draft-date">{draft.date}</span>}
              </div>
              <p className="draft-venue">{draft.venue}</p>
              {draft.note && <p className="draft-note">{draft.note}</p>}
            </div>
          </div>
        ))}
      </div>

      <div className="page-bottom-spacer" />

      {lightbox && <Lightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />}
    </div>
  )
}
