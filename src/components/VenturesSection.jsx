import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { NTHFOLD_CONTENT } from '../data/content';
import { NTHFOLD_TOKENS } from '../data/tokens';
import { PictureAsset } from './PictureAsset';
import { SplitHeading } from './SplitHeading';

function VentureCard({ venture, onNavigate }) {
  const prefersReduced = useReducedMotion();
  const rowRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start']
  });
  const imgY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-16, 16]);

  const variantClass = `venture--${venture.variant}`;
  const isWicket = venture.variant === 'wicket';
  const isDarkSoon = venture.variant === 'soon-blue' || venture.variant === 'soon-grey';

  return (
    <motion.article
      ref={rowRef}
      className={`venture-row ${venture.reversed ? 'venture-row--reversed' : ''} ${variantClass}`}
      initial={prefersReduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={prefersReduced ? undefined : { x: -3, y: -3 }}
      transition={NTHFOLD_TOKENS.motion.springFold}
    >
      <div className="venture-visual">
        <motion.div style={{ width: '100%', height: '100%', y: imgY, scale: prefersReduced ? 1 : 1.06 }}>
          <PictureAsset id={venture.imageId} sizes="(max-width: 820px) 100vw, 40vw" />
        </motion.div>
      </div>

      <div className="venture-body">
        <div className="venture-top">
          <span className={isWicket ? 'venture-wicket-badge' : 'venture-note'}>
            {venture.headerLabel}
          </span>
          <span className="status-tag" data-status={venture.statusType}>
            <span className="status-dot" aria-hidden="true" />
            {venture.status}
          </span>
        </div>

        <div>
          {isDarkSoon && (
            <span className="venture-accent-strip" aria-hidden="true" />
          )}
          <h3
            className="venture-title"
            style={isDarkSoon ? { marginTop: '0.75rem' } : undefined}
          >
            {venture.title}
          </h3>
          {isWicket ? (
            <div className="venture-wicket-sheet">
              <p className="venture-desc">{venture.desc}</p>
            </div>
          ) : (
            <p
              className="venture-desc"
              style={isDarkSoon ? { color: 'var(--ink-muted-on-dark)' } : undefined}
            >
              {venture.desc}
            </p>
          )}
        </div>

        <div className="venture-bottom">
          <span className={isWicket ? 'venture-wicket-badge' : 'venture-note'}>
            {venture.footerLeft}
          </span>
          {venture.footerHref ? (
            <a
              className="crease-next-link"
              href={venture.footerHref}
              onClick={(e) => onNavigate && onNavigate(e, venture.footerHref)}
            >
              {venture.footerLinkLabel}
            </a>
          ) : (
            <span className={isWicket ? 'venture-wicket-badge' : 'venture-note'}>
              {venture.footerRight}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function VenturesSection({ onNavigate }) {
  return (
    <section className="section-pad" id="ventures" aria-labelledby="ventures-heading">
      <div className="container">
        <div className="ventures-intro">
          <div>
            <p className="mono-label">{NTHFOLD_CONTENT.ventures.kicker}</p>
            <SplitHeading
              as="h2"
              id="ventures-heading"
              className="section-heading"
              text={NTHFOLD_CONTENT.ventures.heading}
            />
          </div>
          <p className="hero-lead" style={{ marginBottom: 0 }}>
            Beyond client and studio work, Nthfold runs independent ventures of its own—each signed{' '}
            <strong>an Nthfold venture</strong>, with its own colour, type, and unfinished edge.
          </p>
        </div>

        <div className="ventures-stack">
          {NTHFOLD_CONTENT.ventures.items.map((venture) => (
            <VentureCard key={venture.id} venture={venture} onNavigate={onNavigate} />
          ))}
        </div>

        <div className="crease-divider" style={{ '--crease-accent': 'var(--accent-yellow)' }}>
          <span className="mono-label">How the imagery and film work gets made</span>
          <a
            className="crease-next-link"
            href="#process"
            onClick={(e) => onNavigate && onNavigate(e, '#process')}
          >
            Open 04 / How we work &#8594;
          </a>
        </div>
      </div>
    </section>
  );
}
