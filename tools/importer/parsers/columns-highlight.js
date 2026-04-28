/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-highlight. Base: columns.
 * Source: https://www.seagate.com/solutions/data/big-data/
 * Columns: 1 row, 2 columns: col1 = image, col2 = eyebrow + heading + text + CTA
 * Selector: .content_layout_media
 */
export default function parse(element, { document }) {
  // Extract image from left column
  const img = element.querySelector('.ContentLayoutMedia-imageContainer img');

  // Extract content from right column
  const eyebrow = element.querySelector('.Eyebrow');
  const heading = element.querySelector('h2');
  const description = element.querySelector('p.copy');
  const ctaLink = element.querySelector('.ContentLayoutMedia--buttongroup a.Button');

  // Column 1: Image
  const col1 = [];
  if (img) {
    col1.push(img);
  }

  // Column 2: Content
  const col2 = [];

  if (eyebrow) {
    const em = document.createElement('em');
    em.textContent = eyebrow.textContent.trim();
    col2.push(em);
  }

  if (heading) {
    col2.push(heading);
  }

  if (description) {
    col2.push(description);
  }

  if (ctaLink) {
    col2.push(ctaLink);
  }

  const cells = [];
  cells.push([col1.length > 0 ? col1 : '', col2.length > 0 ? col2 : '']);

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-highlight', cells });
  element.replaceWith(block);
}
