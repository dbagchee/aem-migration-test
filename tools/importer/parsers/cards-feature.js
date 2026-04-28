/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-feature (no images variant). Base: cards.
 * Source: https://www.seagate.com/solutions/data/big-data/
 * Cards (no images): 1 column per row, each row = heading + description
 * Selector: .content_layout_feature_grid_4up
 */
export default function parse(element, { document }) {
  // Find all feature card items
  const cardElements = element.querySelectorAll('.FeatureGrid4Up-card');

  const cells = [];

  cardElements.forEach((card) => {
    const title = card.querySelector('.Button-secondary, span.Button');
    const description = card.querySelector('p.copy');

    const cellContent = [];

    // Create heading from title text
    if (title) {
      const h3 = document.createElement('h3');
      h3.textContent = title.textContent.trim();
      cellContent.push(h3);
    }

    if (description) {
      cellContent.push(description);
    }

    if (cellContent.length > 0) {
      cells.push(cellContent);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-feature', cells });
  element.replaceWith(block);
}
