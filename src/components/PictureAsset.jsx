import React from 'react';
import { NTHFOLD_IMAGE_LIST } from '../data/images';

export function PictureAsset({
  id,
  sizes = '100vw',
  eager = false,
  className = '',
  imgStyle = undefined
}) {
  const item = NTHFOLD_IMAGE_LIST[id];
  if (!item) return null;

  if (item.status === 'placeholder') {
    return (
      <div
        className={`image-placeholder-block ${className}`}
        role="img"
        aria-label={item.alt}
      >
        <span>{item.label}</span>
        <span>{item.subject}</span>
      </div>
    );
  }

  return (
    <picture className={className}>
      <source type="image/webp" srcSet={item.webpSrcSet} sizes={sizes} />
      <img
        src={item.src}
        srcSet={item.jpgSrcSet}
        sizes={sizes}
        width={item.width}
        height={item.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        {...(eager ? { fetchpriority: 'high' } : {})}
        alt={item.alt}
        style={imgStyle}
      />
    </picture>
  );
}
