/* eslint-disable */
/* global WebImporter */

// PARSER IMPORTS
import heroBannerParser from './parsers/hero-banner.js';
import cardsFeatureParser from './parsers/cards-feature.js';
import cardsProductParser from './parsers/cards-product.js';
import cardsLogoParser from './parsers/cards-logo.js';
import cardsResourceParser from './parsers/cards-resource.js';
import columnsHighlightParser from './parsers/columns-highlight.js';

// TRANSFORMER IMPORTS
import seagateCleanupTransformer from './transformers/seagate-cleanup.js';
import seagateSectionsTransformer from './transformers/seagate-sections.js';

// PARSER REGISTRY
const parsers = {
  'hero-banner': heroBannerParser,
  'cards-feature': cardsFeatureParser,
  'cards-product': cardsProductParser,
  'cards-logo': cardsLogoParser,
  'cards-resource': cardsResourceParser,
  'columns-highlight': columnsHighlightParser,
};

// PAGE TEMPLATE CONFIGURATION
const PAGE_TEMPLATE = {
  name: 'solutions-data-page',
  description: 'Seagate solutions data page for big data storage solutions',
  urls: [
    'https://www.seagate.com/solutions/data/big-data/',
  ],
  blocks: [
    {
      name: 'hero-banner',
      instances: ['.feature_content_simple'],
    },
    {
      name: 'cards-feature',
      instances: ['.content_layout_feature_grid_4up'],
    },
    {
      name: 'cards-product',
      instances: ['.card_layout_product_highlight_slider'],
    },
    {
      name: 'cards-logo',
      instances: ['.card_layout_partners'],
    },
    {
      name: 'cards-resource',
      instances: ['.cardlayout'],
    },
    {
      name: 'columns-highlight',
      instances: ['.content_layout_media'],
    },
  ],
  sections: [
    {
      id: 'section-1',
      name: 'Hero',
      selector: '.feature_content_simple',
      style: null,
      blocks: ['hero-banner'],
      defaultContent: [],
    },
    {
      id: 'section-2',
      name: 'Feature Grid',
      selector: '.content_layout_feature_grid_4up',
      style: null,
      blocks: ['cards-feature'],
      defaultContent: ['.FeatureGrid4Up-ctaContainer > h2', '.FeatureGrid4Up-ctaContainer > p'],
    },
    {
      id: 'section-3',
      name: 'AI Banner',
      selector: '.contentlayoutcarousel',
      style: null,
      blocks: ['hero-banner'],
      defaultContent: [],
    },
    {
      id: 'section-4',
      name: 'Whitepaper Highlight',
      selector: '.content_layout_media',
      style: null,
      blocks: ['columns-highlight'],
      defaultContent: [],
    },
    {
      id: 'section-5',
      name: 'Recommended Products',
      selector: '.card_layout_product_highlight_slider',
      style: null,
      blocks: ['cards-product'],
      defaultContent: [],
    },
    {
      id: 'section-6',
      name: 'Partners',
      selector: '.card_layout_partners',
      style: null,
      blocks: ['cards-logo'],
      defaultContent: [],
    },
    {
      id: 'section-7',
      name: 'Recommended Resources',
      selector: '.cardlayout',
      style: null,
      blocks: ['cards-resource'],
      defaultContent: ['.CardLayout-heading > h2'],
    },
    {
      id: 'section-8',
      name: 'CTA Band',
      selector: '.content_layout_centered',
      style: null,
      blocks: [],
      defaultContent: ['.ContentLayoutCentered h2', '.ContentLayoutCentered p', '.ContentLayoutCentered--buttongroup a'],
    },
  ],
};

// TRANSFORMER REGISTRY
const transformers = [
  seagateCleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [seagateSectionsTransformer] : []),
];

/**
 * Execute all page transformers for a specific hook
 */
function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };

  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

/**
 * Find all blocks on the page based on template configuration
 */
function findBlocksOnPage(document, template) {
  const pageBlocks = [];

  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
    });
  });

  return pageBlocks;
}

export default {
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;

    // 1. Execute beforeTransform transformers
    executeTransformers('beforeTransform', main, payload);

    // 2. Find and parse blocks
    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    pageBlocks.forEach((block) => {
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      }
    });

    // 3. Execute afterTransform transformers (cleanup + section breaks)
    executeTransformers('afterTransform', main, payload);

    // 4. Apply WebImporter built-in rules
    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // 5. Generate sanitized path
    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '')
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
