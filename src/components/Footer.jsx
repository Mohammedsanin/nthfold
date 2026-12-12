import React from 'react';
import { BrandMark } from './BrandMark';

export function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <BrandMark size={20} darkSurface />
          <span className="footer-wordmark">nthfold</span>
        </div>

        <div className="footer-meta">
          <span>Original ventures signed "an Nthfold venture"</span>
          <span>&copy; 2026 Nthfold</span>
          <a
            className="back-to-top"
            href="#top"
            onClick={(e) => onNavigate && onNavigate(e, '#top')}
          >
            Top &#8593;
          </a>
        </div>
      </div>
    </footer>
  );
}
