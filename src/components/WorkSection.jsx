import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { NTHFOLD_CONTENT } from '../data/content';
import { NTHFOLD_TOKENS } from '../data/tokens';
import { PictureAsset } from './PictureAsset';
import { SplitHeading } from './SplitHeading';

export function WorkSection({ onNavigate }) {
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleItems =
    activeFilter === 'all'
      ? NTHFOLD_CONTENT.work.items
      : NTHFOLD_CONTENT.work.items.filter((item) => item.category === activeFilter);

  return (
    <section className="section-pad" id="work" aria-labelledby="work-heading">
      <div className="container">
        <div className="work-header">
          <div>
            <p className="mono-label">{NTHFOLD_CONTENT.work.kicker}</p>
            <SplitHeading
              as="h2"
              id="work-heading"
              className="section-heading"
              text={NTHFOLD_CONTENT.work.heading}
            />
          </div>
          <p className="hero-lead" style={{ marginBottom: 0 }}>
            {NTHFOLD_CONTENT.work.lead}
          </p>
        </div>

        <div className="work-pillars" role="list" aria-label="Studio disciplines">
          {NTHFOLD_CONTENT.work.pillars.map((pillar) => (
            <div className="pillar-cell" role="listitem" key={pillar.mode}>
              <span
                className="pillar-accent"
                style={{ background: pillar.accent }}
                aria-hidden="true"
              />
              <span className="mono-label">{pillar.mode}</span>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.desc}</p>
            </div>
          ))}
        </div>

        <div className="work-filter-bar" role="group" aria-label="Filter studio work by category">
          {NTHFOLD_CONTENT.work.filters.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <motion.button
                key={f.id}
                type="button"
                className={`filter-btn ${isActive ? 'is-active' : ''}`}
                data-filter={f.id}
                aria-pressed={isActive}
                onClick={() => setActiveFilter(f.id)}
                whileTap={{ scale: 0.96 }}
                transition={NTHFOLD_TOKENS.motion.springSnap}
              >
                {isActive && (
                  <motion.span
                    className="filter-pill-bg"
                    layoutId="work-filter-pill"
                    transition={NTHFOLD_TOKENS.motion.springSnap}
                  />
                )}
                <span>{f.label}</span>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          layout={!prefersReduced}
          className={`work-field ${activeFilter === 'all' ? 'work-field--all' : 'work-field--filtered'}`}
          id="work-field"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => (
              <motion.article
                key={item.id}
                layout={!prefersReduced}
                className="work-item"
                data-category={item.category}
                style={{ '--item-accent': item.accent }}
                initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                whileHover={prefersReduced ? undefined : { x: -4, y: -4 }}
                whileTap={prefersReduced ? undefined : { scale: 0.99 }}
                transition={NTHFOLD_TOKENS.motion.springFold}
              >
                <div className="work-media-wrap">
                  <PictureAsset id={item.imageId} sizes="(max-width: 860px) 100vw, 45vw" />
                </div>
                <div className="work-meta-row">
                  <span className="mono-label">{item.tag}</span>
                  <span className="status-tag" data-status={item.statusType}>
                    <span className="status-dot" aria-hidden="true" />
                    {item.status}
                  </span>
                </div>
                <h3 className="work-title">{item.title}</h3>
                <p className="work-desc">{item.desc}</p>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="work-honesty-note">{NTHFOLD_CONTENT.work.honestyNote}</p>

        <div className="crease-divider" style={{ '--crease-accent': 'var(--accent-red)' }}>
          <span className="mono-label">Studio work proves range; ventures prove permanence</span>
          <a
            className="crease-next-link"
            href="#ventures"
            onClick={(e) => onNavigate && onNavigate(e, '#ventures')}
          >
            Open 03 / Nthfold ventures &#8594;
          </a>
        </div>
      </div>
    </section>
  );
}
