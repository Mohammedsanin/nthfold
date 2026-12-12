import React from 'react';

export function BrandMark({ size = 24, darkSurface = false }) {
  return (
    <svg
      className="brand-mark"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <rect x="0" y="0" width="32" height="64" fill={darkSurface ? '#F4F2ED' : '#0B0B0C'} />
      <rect x="32" y="0" width="32" height="32" fill="#FFD21F" />
      <rect x="32" y="32" width="16" height="32" fill="#E5322D" />
      <rect x="48" y="32" width="16" height="16" fill="#2F4BFF" />
      <rect x="48" y="48" width="16" height="16" fill="#9AA0A6" />
    </svg>
  );
}
