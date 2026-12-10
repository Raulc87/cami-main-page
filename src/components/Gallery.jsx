import { useState } from 'react'
import { C } from '../constants/colors'
import { UI_TEXT } from '../constants/i18n'
import { useLanguage } from '../context/LanguageContext'
import Picture from './Picture'

// ─────────────────────────────────────────────────────────────────────────────
// Gallery — Cami's photos (CMP-138, US-003)
// Slot order: 1 tall left, 2 top middle, 3 top right, 4 bottom middle, 5 bottom right.
// To change a photo: put the JPEG and its WebP widths in /public/images/ under a new file name
// (the host caches images for a year, CONTRIBUTING.md → Images) and edit its slot below.
// `label` and `labelEs` are the image's alt text, shown only if the photo fails to load.
// `position` is the CSS object-position, set where the default centre crop would cut off her face.
// ─────────────────────────────────────────────────────────────────────────────

const SLOTS = [
  { label: 'Cami at a networking event',  labelEs: 'Cami en un evento de networking',    bg: `linear-gradient(155deg, ${C.navyLight} 0%, ${C.navy} 100%)`,      tall: true,  image: '/images/networking-event.jpg', widths: [320, 640, 960, 1200] },
  { label: 'Cami in a TV interview',      labelEs: 'Cami en una entrevista de televisión', bg: `linear-gradient(145deg, ${C.roseLight} 0%, ${C.rose} 100%)`,    tall: false, image: '/images/tv-interview.jpg', widths: [320, 480, 960], position: '86% 50%' },
  { label: 'Cami speaking at an event',   labelEs: 'Cami hablando en un evento',         bg: `linear-gradient(145deg, ${C.cream} 0%, ${C.roseLight} 100%)`,     tall: false, image: '/images/speaking-event.jpg', widths: [320, 480, 960] },
  { label: 'Cami talking with an attendee', labelEs: 'Cami conversando con una asistente', bg: `linear-gradient(145deg, ${C.navyLight} 0%, ${C.navyMid} 100%)`, tall: false, image: '/images/attendee-conversation.jpg', widths: [320, 480, 960] },
  { label: 'Cami on a podcast',           labelEs: 'Cami en un pódcast',                 bg: `linear-gradient(145deg, ${C.roseLight} 0%, ${C.navyLight} 100%)`, tall: false, image: '/images/podcast.jpg', widths: [320, 480, 800], position: '50% 8%' },
]

export default function Gallery({ r }) {
  const [failedImages, setFailedImages] = useState(() => new Set())
  const { lang } = useLanguage()
  const isEs = lang === 'es'
  const t = UI_TEXT.gallery

  return (
    <section className="section-pad" style={{ padding: '80px 56px', background: C.bg, position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        {/* Heading */}
        <div
          {...r('gal-hd')}
          style={{ marginBottom: 36, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}
        >
          <div>
            <div style={{ fontSize: 10, letterSpacing: '0.22em', textTransform: 'uppercase', color: C.roseText, fontWeight: 700, marginBottom: 10 }}>
              {t.kicker[lang]}
            </div>
            <h2 style={{ fontWeight: 900, fontSize: 36, letterSpacing: '-0.03em', color: C.navy }}>
              {t.headingPre[lang]}{' '}
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: 'italic', fontWeight: 600, color: C.roseText }}>
                {t.headingEm[lang]}
              </span>
            </h2>
          </div>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: C.navyLight, paddingBottom: 4 }}>
            {t.empty[lang]}
          </span>
        </div>

        {/* Grid */}
        <div
          {...r('gal', 60)}
          className="gallery-grid"
          style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gridTemplateRows: '220px 220px', gap: 14 }}
        >
          {SLOTS.map((slot, i) => (
            <div
              key={i}
              className={slot.tall ? 'gallery-tall' : ''}
              style={{
                borderRadius: 14, overflow: 'hidden', position: 'relative',
                background: slot.bg,
                ...(slot.tall ? { gridRow: '1 / 3' } : {}),
              }}
            >
              {slot.image && !failedImages.has(slot.image) ? (
                <Picture
                  src={slot.image}
                  widths={slot.widths}
                  // Phones show two columns (page padding 20 px, gap 10 px); the tall tile is two columns wide
                  // above that.
                  sizes={slot.tall ? '(max-width: 640px) calc(50vw - 25px), (max-width: 1280px) 50vw, 570px' : '(max-width: 640px) calc(50vw - 25px), (max-width: 1280px) 25vw, 285px'}
                  alt={isEs ? slot.labelEs || slot.label : slot.label}
                  loading="lazy"
                  onError={() => setFailedImages((prev) => new Set(prev).add(slot.image))}
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: slot.position }}
                />
              ) : (
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(255,255,255,0.30)', letterSpacing: '0.10em' }}>
                    [ {isEs ? slot.labelEs || slot.label : slot.label} ]
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
