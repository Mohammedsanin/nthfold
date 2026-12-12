import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform
} from 'framer-motion';
import { NTHFOLD_CONTENT } from '../data/content';
import { NTHFOLD_IMAGE_LIST } from '../data/images';

/* --------------------------------------------------------------------------
   01 / THE IDEA — "Through the threshold"
   A pinned scroll scene: the A1 doorway starts as a print on the wall, grows
   full-bleed, and the camera walks through its opening into a crisp vector
   world (beyond reality) where the studio's four beats appear in turn.
   Then a dictionary spread defines Ru'ya and nth.
   -------------------------------------------------------------------------- */

const EASE_FOLD = [0.22, 1, 0.36, 1];

// Doorway opening inside the A1 plate, as fractions of the image.
const DOOR = { left: 0.4, top: 0.256, width: 0.2, height: 0.604 };
const DOOR_ORIGIN = `${(DOOR.left + DOOR.width / 2) * 100}% ${(DOOR.top + DOOR.height / 2) * 100}%`;

const BEATS = [
  { index: '01', verb: 'See', line: 'Notice the shape waiting inside the ordinary.', color: 'var(--accent-yellow)' },
  { index: '02', verb: 'Build', line: 'Turn that vision into working software, film, or a venture.', color: 'var(--accent-blue)' },
  { index: '03', verb: 'Fold', line: 'Every finished piece leaves a fresh edge behind it.', color: 'var(--accent-red)' },
  { index: 'nth', verb: 'Next', line: 'There is always another one waiting to open.', color: 'var(--ink)' }
];
const BEAT_START = 0.6;
const BEAT_SPAN = 0.1;

/* Vector "beyond" landscape that lives inside the doorway — crisp at any scale. */
function BeyondPlanes({ drift }) {
  const a = useTransform(drift, [0, 1], [0, -60]);
  const b = useTransform(drift, [0, 1], [0, 54]);
  const c = useTransform(drift, [0, 1], [0, -30]);
  return (
    <svg className="idea-beyond" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="800" fill="#EFEBE2" />
      <polygon points="0,250 400,190 400,330 0,380" fill="#E4DED1" />
      <motion.g style={{ x: c }}>
        <polygon points="-60,360 470,300 470,400 -60,470" fill="#F7F5F0" />
      </motion.g>
      <motion.g style={{ x: a }}>
        <polygon points="-60,410 300,350 470,380 470,450 -60,520" fill="#0B0B0C" />
        <polygon points="160,395 470,340 470,410" fill="#2F4BFF" />
      </motion.g>
      <motion.g style={{ x: b }}>
        <polygon points="-60,470 470,420 470,500 -60,560" fill="#FFD21F" />
        <polygon points="-60,520 260,500 -60,600" fill="#F4F2ED" />
      </motion.g>
      <motion.g style={{ x: a }}>
        <polygon points="-60,560 470,500 470,610 -60,640" fill="#0B0B0C" />
        <polygon points="-60,590 330,560 -60,700" fill="#FFD21F" />
        <polygon points="120,620 470,560 470,700" fill="#2F4BFF" />
      </motion.g>
      <motion.g style={{ x: b }}>
        <polygon points="-60,690 470,650 470,860 -60,860" fill="#0B0B0C" />
        <polygon points="200,700 470,670 470,740" fill="#E5322D" />
      </motion.g>
      <rect y="760" width="400" height="40" fill="#15161A" />
    </svg>
  );
}

function Beat({ beat, i, progress }) {
  const s = BEAT_START + i * BEAT_SPAN;
  const last = i === BEATS.length - 1;
  const opacity = useTransform(
    progress,
    last ? [s - 0.03, s + 0.02, 1] : [s - 0.03, s + 0.02, s + BEAT_SPAN - 0.02, s + BEAT_SPAN + 0.02],
    last ? [0, 1, 1] : [0, 1, 1, 0]
  );
  const y = useTransform(progress, [s - 0.03, s + 0.03], [28, 0]);
  return (
    <motion.div className="idea-beat" style={{ opacity, y }}>
      <span className="idea-beat-index" style={{ background: beat.color, color: i === 0 ? 'var(--ink)' : 'var(--bg-paper)' }}>
        {beat.index}
      </span>
      <p className="idea-beat-verb">{beat.verb}.</p>
      <p className="idea-beat-line">{beat.line}</p>
    </motion.div>
  );
}

function ThresholdScene({ sceneRef }) {
  const { scrollYProgress: p } = useScroll({ target: sceneRef, offset: ['start start', 'end end'] });
  const [endScale, setEndScale] = useState(5);
  const [activeBeat, setActiveBeat] = useState(-1);

  // Scale needed for the doorway opening to cover the viewport exactly.
  useEffect(() => {
    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = Math.max(vw, vh * 1.5);
      const h = w / 1.5;
      setEndScale(Math.max(vw / (w * DOOR.width), vh / (h * DOOR.height)) * 1.08);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  const scale = useTransform(p, [0, 0.28, 0.58, 1], [0.5, 1, endScale, endScale * 1.18]);
  const frameBorder = useTransform(p, [0.18, 0.28], [1, 0]);
  const beyondOpacity = useTransform(p, [0.3, 0.48], [0, 1]);
  const drift = useTransform(p, [0.4, 1], [0, 1]);

  const headOpacity = useTransform(p, [0.04, 0.2], [1, 0]);
  const leftX = useTransform(p, [0, 0.24], ['0vw', '-18vw']);
  const rightX = useTransform(p, [0, 0.24], ['0vw', '18vw']);
  const capOpacity = useTransform(p, [0, 0.1], [1, 0]);

  const veil = useTransform(p, [0.52, 0.6], [0, 1]);
  const railOpacity = useTransform(p, [0.55, 0.6], [0, 1]);

  useMotionValueEvent(p, 'change', (v) => {
    const idx = v < BEAT_START - 0.01 ? -1 : Math.min(BEATS.length - 1, Math.floor((v - BEAT_START + 0.01) / BEAT_SPAN));
    setActiveBeat((prev) => (prev === idx ? prev : idx));
  });

  const img = NTHFOLD_IMAGE_LIST.A1;

  return (
    <div className="idea-scene" ref={sceneRef}>
      <div className="idea-scene-sticky">
        <motion.div className="idea-scene-media" style={{ x: '-50%', y: '-50%', scale, transformOrigin: DOOR_ORIGIN }}>
          <picture>
            <source type="image/webp" srcSet={img.webpSrcSet} sizes="150vw" />
            <img src={img.src} srcSet={img.jpgSrcSet} sizes="150vw" width={img.width} height={img.height} alt={img.alt} loading="lazy" decoding="async" />
          </picture>
          <motion.div
            className="idea-door"
            style={{
              left: `${DOOR.left * 100}%`,
              top: `${DOOR.top * 100}%`,
              width: `${DOOR.width * 100}%`,
              height: `${DOOR.height * 100}%`,
              opacity: beyondOpacity
            }}
          >
            <BeyondPlanes drift={drift} />
          </motion.div>
          <motion.span className="idea-scene-border" style={{ opacity: frameBorder }} aria-hidden="true" />
        </motion.div>

        {/* Opening title — parts like a pair of doors as you approach */}
        <motion.div className="idea-scene-head" style={{ opacity: headOpacity }}>
          <p className="mono-label idea-scene-kicker">{NTHFOLD_CONTENT.idea.kicker}</p>
          <h2 id="idea-heading" className="idea-scene-title">
            <motion.span className="idea-scene-title-a" style={{ x: leftX }}>Seeing past</motion.span>{' '}
            <motion.span className="idea-scene-title-b" style={{ x: rightX }}>what is real.</motion.span>
          </h2>
        </motion.div>

        <motion.p className="idea-scene-cue mono-label" style={{ opacity: capOpacity }} aria-hidden="true">
          Fig. A1 &mdash; The threshold &middot; scroll to step through
        </motion.p>

        {/* Beyond the door: the four beats */}
        <motion.div className="idea-scene-veil" style={{ opacity: veil }} aria-hidden="true" />
        <div className="container idea-beats-wrap">
          <div className="idea-beats" aria-live="polite">
            {BEATS.map((beat, i) => (
              <Beat key={beat.index} beat={beat} i={i} progress={p} />
            ))}
          </div>
          <motion.ol className="idea-rail" style={{ opacity: railOpacity }} aria-hidden="true">
            {BEATS.map((beat, i) => (
              <li key={beat.index} className={i <= activeBeat ? 'is-on' : undefined}>
                <span style={{ background: i <= activeBeat ? beat.color : 'transparent' }} />
                {beat.index} / {beat.verb}
              </li>
            ))}
          </motion.ol>
        </div>
      </div>
    </div>
  );
}

/* Reduced-motion version: same content, no pinning. */
function StaticScene() {
  return (
    <div className="container idea-static">
      <p className="mono-label">{NTHFOLD_CONTENT.idea.kicker}</p>
      <h2 id="idea-heading" className="idea-static-title">Seeing past what is real.</h2>
      <figure className="idea-static-figure">
        <picture>
          <source type="image/webp" srcSet={NTHFOLD_IMAGE_LIST.A1.webpSrcSet} sizes="100vw" />
          <img src={NTHFOLD_IMAGE_LIST.A1.src} alt={NTHFOLD_IMAGE_LIST.A1.alt} width="2400" height="1600" loading="lazy" />
        </picture>
      </figure>
      <ol className="idea-static-beats">
        {BEATS.map((b) => (
          <li key={b.index}>
            <span className="idea-beat-index" style={{ background: b.color, color: b.index === '01' ? 'var(--ink)' : 'var(--bg-paper)' }}>{b.index}</span>
            <strong>{b.verb}.</strong> {b.line}
          </li>
        ))}
      </ol>
    </div>
  );
}

const reveal = (reduced, delay = 0) =>
  reduced
    ? {}
    : {
        initial: { y: 36, opacity: 0 },
        whileInView: { y: 0, opacity: 1 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 1, delay, ease: EASE_FOLD }
      };

export function IdeaSection({ onNavigate }) {
  const reduced = Boolean(useReducedMotion());
  const sceneRef = useRef(null);

  return (
    <section className="idea-section" id="idea" aria-labelledby="idea-heading">
      {reduced ? <StaticScene /> : <ThresholdScene sceneRef={sceneRef} />}

      {/* Lexicon spread */}
      <div className="container idea-lexicon">
        <motion.div className="idea-lexicon-head" {...reveal(reduced)}>
          <span className="mono-label">Lexicon &mdash; where the name comes from</span>
          <p className="idea-lexicon-lead">
            Nthfold is two ideas folded into one word: a way of seeing, and a promise that the work never stops at the last page.
          </p>
        </motion.div>

        <div className="idea-entries">
          <motion.article className="idea-entry idea-entry--ruya" {...reveal(reduced, 0.05)}>
            <span className="idea-entry-glyph" lang="ar" dir="rtl" aria-hidden="true">رؤيا</span>
            <header className="idea-entry-head">
              <h3 className="idea-entry-word">Ru&rsquo;ya</h3>
              <span className="idea-entry-meta">
                <span lang="ar" dir="rtl">رؤيا</span> &middot; /ruʔ.jaː/ &middot; <em>noun, Arabic</em>
              </span>
            </header>
            <ol className="idea-entry-senses">
              <li>Vision &mdash; looking past the surface of what already exists to see the shape waiting inside it.</li>
              <li>The root of the studio: every product, film and venture starts as something seen before it is made.</li>
            </ol>
            <span className="idea-entry-tab" style={{ background: 'var(--accent-yellow)' }} aria-hidden="true" />
          </motion.article>

          <motion.article className="idea-entry idea-entry--nth" {...reveal(reduced, 0.15)}>
            <span className="idea-entry-glyph idea-entry-glyph--nth" aria-hidden="true">n<sup>th</sup></span>
            <header className="idea-entry-head">
              <h3 className="idea-entry-word">nth fold</h3>
              <span className="idea-entry-meta">
                /enθ fəʊld/ &middot; <em>noun</em>
              </span>
            </header>
            <ol className="idea-entry-senses">
              <li>{NTHFOLD_CONTENT.idea.nthNote}</li>
              <li>The studio itself: AI software, generated film and imagery, and our own ventures, worked side by side as one craft.</li>
            </ol>
            <span className="idea-entry-tab" style={{ background: 'var(--accent-blue)' }} aria-hidden="true" />
          </motion.article>
        </div>

        <div className="crease-divider" style={{ '--crease-accent': 'var(--accent-blue)' }}>
          <span className="mono-label">Every seam opens onto the next</span>
          <a className="crease-next-link" href="#work" onClick={(e) => onNavigate && onNavigate(e, '#work')}>
            Open 02 / The work &#8594;
          </a>
        </div>
      </div>
    </section>
  );
}
