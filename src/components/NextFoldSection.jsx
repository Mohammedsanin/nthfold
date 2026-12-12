import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { NTHFOLD_CONTENT } from '../data/content';
import { NTHFOLD_TOKENS } from '../data/tokens';
import { SplitHeading } from './SplitHeading';

export function NextFoldSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(NTHFOLD_CONTENT.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
    }
  };

  return (
    <section className="next-fold-section" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="next-fold-grid">
          <div>
            <p className="mono-label">{NTHFOLD_CONTENT.contact.kicker}</p>
            <SplitHeading
              as="h2"
              id="contact-heading"
              className="next-fold-title"
              text={NTHFOLD_CONTENT.contact.heading}
            />
            <p className="next-fold-lead">{NTHFOLD_CONTENT.contact.lead}</p>
          </div>

          <div className="contact-list">
            <div>
              <p className="contact-item-label">Email</p>
              <div className="contact-action-row">
                <a className="contact-link" href={`mailto:${NTHFOLD_CONTENT.contact.email}`}>
                  {NTHFOLD_CONTENT.contact.email}
                </a>
                <motion.button
                  type="button"
                  className="copy-email-btn"
                  id="copy-email-btn"
                  onClick={handleCopy}
                  whileTap={{ scale: 0.94 }}
                  transition={NTHFOLD_TOKENS.motion.springSnap}
                >
                  {copied ? 'Copied' : 'Copy'}
                </motion.button>
              </div>
            </div>
            <div>
              <p className="contact-item-label">Instagram</p>
              <a
                className="contact-link"
                href={NTHFOLD_CONTENT.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {NTHFOLD_CONTENT.contact.instagramHandle}
              </a>
            </div>
          </div>
        </div>

        <p className="launch-confirm-note">{NTHFOLD_CONTENT.contact.confirmNote}</p>
      </div>
    </section>
  );
}
