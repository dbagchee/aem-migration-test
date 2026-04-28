/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-banner. Base: hero.
 * Source: https://www.seagate.com/solutions/data/big-data/
 * Hero block: Row 1 = background image, Row 2 = heading + text + CTA
 * Selectors from: .feature_content_simple, .contentlayoutcarousel
 */
export default function parse(element, { document }) {
  // Extract background image (large rendition preferred)
  const bgImg = element.querySelector(
    '.FeatureContentLayoutSimple-background-large img, '
    + '.ContentLayoutCarousel-background-large img, '
    + '.FeatureContentLayoutSimple-background-medium img, '
    + '.ContentLayoutCarousel-background-medium img'
  );

  // Extract heading (h1 or h2)
  const heading = element.querySelector('h1, h2');

  // Extract description paragraph
  const description = element.querySelector('p.copy, .copy.copy-large, .swiper-slide-content .copy');

  // Extract CTA links
  const ctaLinks = Array.from(element.querySelectorAll(
    'a.Button, a.Button-primary, a.Button-outline, .ContentLayoutCarousel-primaryButton'
  ));

  const cells = [];

  // Row 1: Background image (optional per hero block spec)
  if (bgImg) {
    cells.push([bgImg]);
  }

  // Row 2: Content (heading + description + CTAs)
  const contentCell = [];
  if (heading) contentCell.push(heading);
  if (description) contentCell.push(description);
  contentCell.push(...ctaLinks);
  if (contentCell.length > 0) {
    cells.push(contentCell);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-banner', cells });
  element.replaceWith(block);
}
