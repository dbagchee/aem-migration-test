/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-logo. Base: cards.
 * Source: https://www.seagate.com/solutions/data/big-data/
 * Cards (with images): 2 columns per row, col1 = logo image, col2 = link text
 * Selector: .card_layout_partners
 */
export default function parse(element, { document }) {
  // Find partner list items
  const partnerItems = element.querySelectorAll('.partners__list--card');

  const cells = [];

  partnerItems.forEach((item) => {
    const img = item.querySelector('img');
    const link = item.querySelector('a');

    if (!img) return;

    const imageCell = [img];

    const textCell = [];
    if (link && link.href) {
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.title || 'Learn more';
      textCell.push(a);
    }

    cells.push([imageCell, textCell.length > 0 ? textCell : '']);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-logo', cells });
  element.replaceWith(block);
}
