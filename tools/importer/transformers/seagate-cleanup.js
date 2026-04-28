/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: Seagate cleanup.
 * Selectors from captured DOM of https://www.seagate.com/solutions/data/big-data/
 */
const TransformHook = { beforeTransform: 'beforeTransform', afterTransform: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove cookie/consent banners, accessibility widgets, overlays (from captured DOM)
    WebImporter.DOMUtils.remove(element, [
      '#onetrust-consent-sdk',
      '.ot-sdk-container',
      '[class*="onetrust"]',
      '.uwy',
      '.uw-sl',
      '.uw-s10-bottom-ruler-guide',
      '.uw-s10-right-ruler-guide',
      '.uw-s10-left-ruler-guide',
      '.uw-s10-reading-guide',
      '.uw-s12-tooltip',
      '.uwaw-dictionary-tooltip',
      'iframe.uwif',
    ]);
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove non-authorable content: header, footer, login modals, nav
    WebImporter.DOMUtils.remove(element, [
      'header.PrimaryNavEComm',
      'section.Footer',
      '.LoginModal',
      '.Search',
      'noscript',
      'iframe',
      'link',
    ]);

    // Clean tracking attributes
    element.querySelectorAll('*').forEach((el) => {
      el.removeAttribute('data-cmp-data-layer-enabled');
      el.removeAttribute('data-viewport');
      el.removeAttribute('data-direction');
      el.removeAttribute('data-uw-rm-skl');
    });
  }
}
