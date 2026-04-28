/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-resource. Base: cards.
 * Source: https://www.seagate.com/solutions/data/big-data/
 * Cards (with images): 2 columns per row, col1 = image, col2 = eyebrow + title + description
 * Selector: .cardlayout
 */
export default function parse(element, { document }) {
  // Find card items
  const cardItems = element.querySelectorAll('.CardLayout-card');

  const cells = [];

  cardItems.forEach((card) => {
    const img = card.querySelector('.card-thumb img, .card-thumb picture img');
    const eyebrow = card.querySelector('.card-eyebrow');
    const titleEl = card.querySelector('.card-title');
    const description = card.querySelector('p.card-body');
    const link = card.querySelector('a');

    const imageCell = [];
    if (img) {
      imageCell.push(img);
    }

    const textCell = [];

    // Add eyebrow as emphasized text
    if (eyebrow) {
      const em = document.createElement('em');
      em.textContent = eyebrow.textContent.trim();
      textCell.push(em);
    }

    // Add title as heading with link
    if (titleEl) {
      const h3 = document.createElement('h3');
      if (link && link.href) {
        const a = document.createElement('a');
        a.href = link.href;
        a.textContent = titleEl.textContent.trim();
        h3.appendChild(a);
      } else {
        h3.textContent = titleEl.textContent.trim();
      }
      textCell.push(h3);
    }

    if (description) {
      textCell.push(description);
    }

    if (textCell.length > 0) {
      cells.push([imageCell.length > 0 ? imageCell : '', textCell]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-resource', cells });
  element.replaceWith(block);
}
