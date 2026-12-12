import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { NTHFOLD_CONTENT } from '../data/content';
import { NTHFOLD_TOKENS } from '../data/tokens';
import { SplitHeading } from './SplitHeading';

export function ProcessSection({ onNavigate }) {
  const prefersReduced = useReducedMotion();
  const [activeNum, setActiveNum] = useState('01');

  const activeStep =
    NTHFOLD_CONTENT.process.steps.find((s) => s.num === activeNum) ||
    NTHFOLD_CONTENT.process.steps[0];

  return (
    <section className="section-pad" id="process" aria-labelledby="process-heading">
      <div className="container">
        <div className="process-header">
          <p className="mono-label">{NTHFOLD_CONTENT.process.kicker}</p>
          <SplitHeading
            as="h2"
            id="process-heading"
            className="section-heading"
            text={NTHFOLD_CONTENT.process.heading}
          />
          <p className="hero-lead" style={{ marginBottom: 0 }}>
            {NTHFOLD_CONTENT.process.lead}
          </p>
        </div>

        <div className="process-board">
          <ol className="process-folds" id="process-list">
            {NTHFOLD_CONTENT.process.steps.map((step) => {
              const isActive = step.num === activeNum;
              return (
                <li
                  key={step.num}
                  className={`process-step ${isActive ? 'is-active' : ''}`}
                  tabIndex={0}
                  data-step={step.num}
                  onClick={() => setActiveNum(step.num)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveNum(step.num);
                    }
                  }}
                >
                  {isActive && (
                    <motion.div
                      className="process-active-bg"
                      layoutId="process-active-bg"
                      transition={NTHFOLD_TOKENS.motion.springSnap}
                    />
                  )}
                  <span className="process-num">{step.num} /</span>
                  <div className="process-main">
                    <span className="process-name">{step.title}</span>
                    <span className="process-copy">{step.copy}</span>
                  </div>
                  <motion.span
                    className="process-marker"
                    aria-hidden="true"
                    animate={{
                      rotate: isActive ? 45 : 0,
                      backgroundColor: isActive ? step.swatch : 'rgba(244,242,237,0)'
                    }}
                    transition={NTHFOLD_TOKENS.motion.springSnap}
                  />
                </li>
              );
            })}
          </ol>

          <aside className="process-spec-card" id="process-spec-card" aria-live="polite">
            <motion.div
              className="spec-swatch"
              id="spec-swatch"
              aria-hidden="true"
              animate={{ backgroundColor: activeStep.swatch }}
              transition={{ duration: 0.25 }}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.num}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                transition={NTHFOLD_TOKENS.motion.springSnap}
                style={{ display: 'grid', gap: '1.25rem' }}
              >
                <div>
                  <p className="mono-label" id="spec-step-num">
                    Step {activeStep.num} / Director's Fold
                  </p>
                  <h3 className="spec-title" id="spec-step-title">
                    {activeStep.title}
                  </h3>
                </div>
                <div className="spec-row">
                  <span className="mono-label">Studio output</span>
                  <p className="spec-value" id="spec-output">
                    {activeStep.output}
                  </p>
                </div>
                <div className="spec-row">
                  <span className="mono-label">Rule</span>
                  <p className="spec-value" id="spec-rule">
                    {activeStep.rule}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>

        <div className="crease-divider" style={{ '--crease-accent': 'var(--accent-blue)' }}>
          <span className="mono-label">Ready when you are</span>
          <a
            className="crease-next-link"
            href="#contact"
            onClick={(e) => onNavigate && onNavigate(e, '#contact')}
          >
            Open 05 / Next fold &#8594;
          </a>
        </div>
      </div>
    </section>
  );
}
