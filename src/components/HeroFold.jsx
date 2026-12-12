import React, { useCallback, useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useScroll } from 'framer-motion';
import { NTHFOLD_CONTENT } from '../data/content';
import { NTHFOLD_IMAGE_LIST } from '../data/images';

/* --------------------------------------------------------------------------
   HERO — "The nth fold"
   Reality (H1: the folded object) sits underneath. The imagined world (H2)
   is a sheet cut into N accordion panels that unfold one after another,
   re-crease under the pointer, breathe at rest, and fold back up on scroll.
   -------------------------------------------------------------------------- */

const EASE_FOLD = [0.22, 1, 0.36, 1];
const EASE_SHEET = [0.65, 0, 0.35, 1];
const MOBILE_QUERY = '(max-width: 680px)';
const PANEL_ACCENTS = ['var(--accent-yellow)', 'var(--accent-red)', 'var(--accent-blue)', 'var(--accent-grey)'];
const MARQUEE_ITEMS = [
  'AI products',
  'Moving image',
  'Original ventures',
  'Experiments & tools',
  'Ru’ya — vision beyond reality'
];

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (t) => t * t * (3 - 2 * t);
const pad2 = (v) => String(v).padStart(2, '0');

function usePanelCount() {
  const get = () =>
    typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches ? 4 : 7;
  const [count, setCount] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = () => setCount(mq.matches ? 4 : 7);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return count;
}

function HeroImage({ id, onLoad, eager = false }) {
  const item = NTHFOLD_IMAGE_LIST[id];
  return (
    <picture>
      <source type="image/webp" srcSet={item.webpSrcSet} sizes="(max-width: 900px) 100vw, 60vw" />
      <img
        src={item.src}
        srcSet={item.jpgSrcSet}
        sizes="(max-width: 900px) 100vw, 60vw"
        width={item.width}
        height={item.height}
        alt=""
        loading="eager"
        decoding="async"
        {...(eager ? { fetchpriority: 'high' } : {})}
        onLoad={onLoad}
        draggable={false}
      />
    </picture>
  );
}

/* A word whose lower half folds down into place along a yellow crease. */
function CreaseWord({ children, reduced, delay }) {
  return (
    <span className="crease-word">
      <span className="crease-word__top">{children}</span>
      <motion.span
        className="crease-word__bottom"
        aria-hidden="true"
        initial={reduced ? false : { rotateX: -96, opacity: 0.4 }}
        animate={{ rotateX: 0, opacity: 1 }}
        transition={{ duration: 1.1, delay, ease: EASE_FOLD }}
      >
        {children}
      </motion.span>
      <motion.span
        className="crease-word__line"
        aria-hidden="true"
        initial={reduced ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, delay: delay - 0.25, ease: EASE_FOLD }}
      />
    </span>
  );
}

function RevealLine({ children, delay, reduced }) {
  return (
    <span className="hero-line">
      <motion.span
        className="hero-line-inner"
        initial={reduced ? false : { y: '108%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 1.05, delay, ease: EASE_FOLD }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function HeroFold({ onNavigate }) {
  const reduced = Boolean(useReducedMotion());
  const panels = usePanelCount();

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const realityRef = useRef(null);
  const panelRefs = useRef([]);
  const shadeRefs = useRef([]);
  const shapeRefs = useRef([]);

  const [mode, setMode] = useState('imagined');
  const [openCount, setOpenCount] = useState(reduced ? panels : 0);
  const [imageReady, setImageReady] = useState(false);

  const unfold = useMotionValue(reduced ? 1 : 0);
  const mountedAt = useRef(typeof performance !== 'undefined' ? performance.now() : 0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const pointer = useRef({ x: 0.5, y: 0.5, on: 0, sx: 0.5, sy: 0.5, son: 0 });

  const { hero } = NTHFOLD_CONTENT;
  const fwd = (href) => (e) => onNavigate && onNavigate(e, href);

  // Start the unfold once the imagined plate has decoded (with a safety net).
  const markReady = useCallback(() => setImageReady(true), []);
  useEffect(() => {
    const t = setTimeout(markReady, 1600);
    return () => clearTimeout(t);
  }, [markReady]);

  useEffect(() => {
    if (!imageReady) return undefined;
    if (reduced) {
      unfold.set(mode === 'imagined' ? 1 : 0);
      return undefined;
    }
    const controls = animate(unfold, mode === 'imagined' ? 1 : 0, {
      duration: mode === 'imagined' ? 2.1 : 1.4,
      // first unfold waits for the frame wipe to show reality before imagining over it
      delay: Math.max(0.05, 1.45 - (performance.now() - mountedAt.current) / 1000),
      ease: EASE_SHEET
    });
    return () => controls.stop();
  }, [imageReady, mode, reduced, unfold]);

  // One rAF loop drives every panel, the frame tilt and the parallax shapes.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const p = pointer.current;
    let raf = null;
    let visible = true;
    let lastOpen = -1;
    const start = performance.now();

    const tick = (now) => {
      raf = null;
      const t = (now - start) / 1000;
      p.sx += (p.x - p.sx) * 0.07;
      p.sy += (p.y - p.sy) * 0.07;
      p.son += (p.on - p.son) * 0.05;

      const u = unfold.get();
      const s = reduced ? 0 : clamp01(scrollYProgress.get() * 1.4);
      const span = 1.8;
      let open = 0;

      for (let i = 0; i < panels; i += 1) {
        const el = panelRefs.current[i];
        const shade = shadeRefs.current[i];
        if (!el) continue;
        const local = smooth(clamp01((u * (panels - 1 + span) - i) / span));
        const sign = i % 2 === 0 ? 1 : -1;
        const center = (i + 0.5) / panels;
        const d = (p.sx - center) * panels;
        const lift = reduced ? 0 : p.son * Math.exp(-d * d * 0.45) * 18;
        const breath = reduced ? 0 : Math.sin(t * 0.9 + i * 0.8) * 1.4 * local;
        const folded = (1 - local) * 90 + s * 38 + lift + breath;
        const angle = Math.min(Math.max(folded, -2), 90) * sign;
        el.style.transform = `rotateY(${angle.toFixed(2)}deg)`;
        // edge-on panels still leave a hairline under perspective; hide them outright
        el.style.visibility = Math.abs(angle) > 87.5 ? 'hidden' : 'visible';
        if (shade) shade.style.opacity = (Math.abs(angle) / 90).toFixed(3);
        if (local > 0.985) open += 1;
      }

      if (open !== lastOpen) {
        lastOpen = open;
        setOpenCount(open);
      }

      if (!reduced) {
        const tx = p.sx - 0.5;
        const ty = p.sy - 0.5;
        if (frameRef.current) {
          frameRef.current.style.transform = `rotateX(${(-ty * 4 * p.son).toFixed(2)}deg) rotateY(${(tx * 6 * p.son).toFixed(2)}deg)`;
        }
        if (realityRef.current) {
          realityRef.current.style.transform = `translate3d(${(-tx * 14).toFixed(1)}px, ${(s * 40).toFixed(1)}px, 0) scale(1.08)`;
        }
        shapeRefs.current.forEach((shape, k) => {
          if (!shape) return;
          const depth = (k + 1) * 10;
          const bob = Math.sin(t * 0.7 + k * 1.7) * 4;
          shape.style.transform = `translate3d(${(tx * depth).toFixed(1)}px, ${(ty * depth + bob - s * depth * 3).toFixed(1)}px, 0)`;
        });
      }

      if (visible && !document.hidden) raf = requestAnimationFrame(tick);
    };

    const run = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      const r = stage.getBoundingClientRect();
      p.x = clamp01((e.clientX - r.left) / Math.max(r.width, 1));
      p.y = clamp01((e.clientY - r.top) / Math.max(r.height, 1));
      p.on = e.pointerType === 'touch' ? 0 : 1;
    };
    const onLeave = () => {
      p.on = 0;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        run();
      },
      { threshold: 0 }
    );
    io.observe(stage);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', run);
    run();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', run);
    };
  }, [panels, reduced, scrollYProgress, unfold]);

  const isImagined = mode === 'imagined';
  const fadeUp = (delay) =>
    reduced
      ? {}
      : {
          initial: { y: 22, opacity: 0 },
          animate: { y: 0, opacity: 1 },
          transition: { duration: 0.9, delay, ease: EASE_FOLD }
        };

  return (
    <section className="hero" aria-labelledby="hero-heading" ref={sectionRef}>
      <div className="container">
        <div className="hero-grid">
          {/* ---------------- Copy ---------------- */}
          <div className="hero-copy">
            <motion.div className="hero-kicker" {...fadeUp(0.05)}>
              <span className="hero-kicker-mark" aria-hidden="true">
                {PANEL_ACCENTS.map((c) => (
                  <span key={c} style={{ background: c }} />
                ))}
              </span>
              <span className="mono-label">
                Ru&rsquo;ya (<span lang="ar" dir="rtl">رؤيا</span>) &mdash; AI studio &amp; ventures
              </span>
            </motion.div>

            <h1 id="hero-heading" className="hero-title" aria-label={hero.headline}>
              <span aria-hidden="true">
                <RevealLine delay={0.12} reduced={reduced}>Vision</RevealLine>
                <RevealLine delay={0.22} reduced={reduced}>beyond</RevealLine>
                <RevealLine delay={0.32} reduced={reduced}>
                  <CreaseWord reduced={reduced} delay={1.05}>
                    reality.
                  </CreaseWord>
                </RevealLine>
              </span>
            </h1>

            <motion.p className="hero-lead" {...fadeUp(0.55)}>
              {hero.lead}
            </motion.p>

            <motion.div className="hero-controls" {...fadeUp(0.7)}>
              <div className="hero-toggle" role="group" aria-label="Choose the scene">
                {[
                  ['reality', 'Reality'],
                  ['imagined', 'Imagined']
                ].map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={mode === key}
                    onClick={() => setMode(key)}
                    className={mode === key ? 'is-active' : undefined}
                  >
                    {mode === key && (
                      <motion.span
                        layoutId="hero-toggle-thumb"
                        className="hero-toggle-thumb"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="hero-toggle-label">{label}</span>
                  </button>
                ))}
              </div>

              <div className="hero-meter" aria-hidden="true">
                <span className="hero-meter-bars">
                  {Array.from({ length: panels }, (_, i) => (
                    <span
                      key={i}
                      style={{
                        background: i < openCount ? PANEL_ACCENTS[i % PANEL_ACCENTS.length] : 'transparent'
                      }}
                    />
                  ))}
                </span>
                <span className="mono-label">
                  Folds {pad2(openCount)}/{pad2(panels)}
                </span>
              </div>
            </motion.div>

            <motion.div className="hero-actions" {...fadeUp(0.82)}>
              <motion.a
                className="btn-primary"
                href={hero.ctaHref}
                onClick={fwd(hero.ctaHref)}
                whileHover={{ x: -2, y: -2, boxShadow: '5px 5px 0 #FFD21F' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.7 }}
              >
                <span>{hero.ctaLabel}</span>
                <span aria-hidden="true">&#8595;</span>
              </motion.a>
              <a className="hero-link" href="#ventures" onClick={fwd('#ventures')}>
                <span>Our ventures</span>
                <span aria-hidden="true">&#8594;</span>
              </a>
            </motion.div>
          </div>

          {/* ---------------- Stage ---------------- */}
          <div className="hero-visual">
            <div className="hero-stage" id="hero-stage" ref={stageRef} data-mode={mode}>
              <motion.div
                className="hero-stage-frame"
                ref={frameRef}
                initial={reduced ? false : { clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{ duration: 1.15, delay: 0.2, ease: EASE_SHEET }}
              >
                <div className="hero-reality" ref={realityRef} aria-hidden="true">
                  <HeroImage id="H1" eager />
                </div>

                <div className="hero-panels" aria-hidden="true" style={{ '--n': panels }}>
                  {Array.from({ length: panels }, (_, i) => (
                    <div
                      key={`${panels}-${i}`}
                      className="hero-panel"
                      ref={(el) => {
                        panelRefs.current[i] = el;
                      }}
                      style={{ '--i': i }}
                    >
                      <div className="hero-panel-img">
                        <HeroImage id="H2" eager onLoad={i === 0 ? markReady : undefined} />
                      </div>
                      <span
                        className="hero-panel-shade"
                        ref={(el) => {
                          shadeRefs.current[i] = el;
                        }}
                      />
                    </div>
                  ))}
                </div>

                <span className="hero-grain" aria-hidden="true" />

                <span className="hero-chip hero-chip--fig" aria-hidden="true">
                  Fig. 00 &mdash; One room
                </span>
                <span className="hero-chip hero-chip--state" aria-hidden="true">
                  <span className="hero-chip-dot" />
                  {isImagined ? 'Imagined world' : 'Reality'}
                </span>
              </motion.div>

              <span className="sr-only" role="img" aria-label={isImagined ? NTHFOLD_IMAGE_LIST.H2.alt : NTHFOLD_IMAGE_LIST.H1.alt} />
              <span className="sr-only" aria-live="polite">
                {isImagined ? 'Showing the imagined world' : 'Showing reality'}
              </span>

              {['sq', 'bar', 'dot'].map((kind, k) => (
                <span
                  key={kind}
                  className={`hero-shape hero-shape--${kind}`}
                  aria-hidden="true"
                  ref={(el) => {
                    shapeRefs.current[k] = el;
                  }}
                />
              ))}
            </div>

            <motion.div className="hero-caption" {...fadeUp(1.1)}>
              <span className="mono-label">Reality &rarr; Imagined &middot; move across to crease</span>
              <span className="mono-label">N &rarr; N+1</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ---------------- Capability ticker ---------------- */}
      <motion.div className="hero-marquee" aria-hidden="true" {...fadeUp(1.2)}>
        <div className="hero-marquee-track">
          {[0, 1].map((g) => (
            <div className="hero-marquee-group" key={g}>
              {MARQUEE_ITEMS.map((item, i) => (
                <span className="hero-marquee-item" key={item}>
                  <span
                    className="hero-marquee-dot"
                    style={{ background: PANEL_ACCENTS[i % PANEL_ACCENTS.length] }}
                  />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>

      <div className="container">
        <div className="crease-divider hero-divider" style={{ '--crease-accent': 'var(--accent-yellow)' }}>
          <span className="mono-label">00 / First fold &mdash; every finish opens the next</span>
          <a className="crease-next-link" href="#idea" onClick={fwd('#idea')}>
            Open 01 / The idea &#8594;
          </a>
        </div>
      </div>
    </section>
  );
}
