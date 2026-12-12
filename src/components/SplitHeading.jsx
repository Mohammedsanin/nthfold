import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { NTHFOLD_TOKENS } from '../data/tokens';

export function SplitHeading({
  as: Tag = 'h2',
  id,
  className = '',
  text,
  immediate = false,
  children
}) {
  const prefersReduced = useReducedMotion();
  const label = text || (typeof children === 'string' ? children : '');
  const words = label.split(/\s+/).filter(Boolean);

  if (prefersReduced || !words.length) {
    return (
      <Tag id={id} className={className}>
        {children || text}
      </Tag>
    );
  }

  const MotionTag = motion[Tag] || motion.h2;

  return (
    <MotionTag
      id={id}
      className={className}
      aria-label={label}
      initial="hidden"
      animate={immediate ? 'visible' : undefined}
      whileInView={immediate ? undefined : 'visible'}
      viewport={immediate ? undefined : { once: true, amount: 0.05 }}
    >
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="hero-title-word" aria-hidden="true">
            <motion.span
              style={{ display: 'inline-block' }}
              variants={{
                hidden: { y: '105%' },
                visible: {
                  y: '0%',
                  transition: {
                    ...NTHFOLD_TOKENS.motion.springFold,
                    delay: idx * 0.045
                  }
                }
              }}
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </MotionTag>
  );
}
