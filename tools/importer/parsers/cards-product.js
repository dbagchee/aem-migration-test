/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-product. Base: cards.
 * Source: https://www.seagate.com/solutions/data/big-data/
 * Cards (with images): 2 columns per row, col1 = image, col2 = heading + description
 * Selector: .card_layout_product_highlight_slider
 */
export default function parse(element, { document }) {
  // Find product slide items (skip empty/duplicate slides)
  const slides = element.querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)');

  const cells = [];

  slides.forEach((slide) => {
    const img = slide.querySelector('.slide-image img, .slide-image picture img');
    const titleEl = slide.querySelector('.slide-cta, span.slide-cta');
    const description = slide.querySelector('p.slide-body');
    const link = slide.querySelector('a.slide-link');

    // Skip slides without meaningful content
    if (!titleEl && !description) return;

    const imageCell = [];
    if (img) {
      imageCell.push(img);
    }

    const textCell = [];
    if (titleEl && link) {
      const h3 = document.createElement('h3');
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = titleEl.textContent.trim();
      h3.appendChild(a);
      textCell.push(h3);
    } else if (titleEl) {
      const h3 = document.createElement('h3');
      h3.textContent = titleEl.textContent.trim();
      textCell.push(h3);
    }

    if (description) {
      textCell.push(description);
    }

    if (textCell.length > 0) {
      cells.push([imageCell.length > 0 ? imageCell : '', textCell]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-product', cells });
  element.replaceWith(block);
}
