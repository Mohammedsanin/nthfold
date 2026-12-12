import React, { useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { NTHFOLD_CONTENT } from '../data/content';
import { NTHFOLD_TOKENS } from '../data/tokens';
import { BrandMark } from './BrandMark';

export function Header({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001
  });

  const handleLinkClick = (e, href) => {
    setMenuOpen(false);
    if (onNavigate) onNavigate(e, href);
  };

  return (
    <>
      <header className="site-header" id="top">
        <div className="scroll-fold-track" aria-hidden="true">
          <motion.div
            className="scroll-fold-bar"
            id="scroll-fold-bar"
            style={{ scaleX: smoothProgress }}
          />
        </div>

        <div className="container header-inner">
          <motion.a
            className="brand-lockup"
            href="#top"
            aria-label="nthfold home"
            onClick={(e) => handleLinkClick(e, '#top')}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.97 }}
            transition={NTHFOLD_TOKENS.motion.springSnap}
          >
            <BrandMark size={24} />
            <span className="brand-wordmark">nthfold</span>
          </motion.a>

          <nav
            className="primary-nav"
            aria-label="Primary"
            onMouseLeave={() => setHoveredHref(null)}
          >
            {NTHFOLD_CONTENT.nav.map((item) => (
              <a
                key={item.href}
                className="nav-link"
                href={item.href}
                onMouseEnter={() => setHoveredHref(item.href)}
                onFocus={() => setHoveredHref(item.href)}
                onClick={(e) => handleLinkClick(e, item.href)}
              >
                <span>{item.label}</span>
                {hoveredHref === item.href && (
                  <motion.span
                    className="nav-link-underline"
                    layoutId="nav-hover-underline"
                    transition={NTHFOLD_TOKENS.motion.springSnap}
                  />
                )}
              </a>
            ))}
          </nav>

          <motion.button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            id="mobile-menu-toggle"
            whileTap={{ scale: 0.95 }}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </motion.button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            id="mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={NTHFOLD_TOKENS.motion.springSnap}
          >
            <nav aria-label="Mobile navigation">
              {NTHFOLD_CONTENT.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                >
                  {item.mobileLabel}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
