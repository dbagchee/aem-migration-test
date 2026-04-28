var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-solutions-data-page.js
  var import_solutions_data_page_exports = {};
  __export(import_solutions_data_page_exports, {
    default: () => import_solutions_data_page_default
  });

  // tools/importer/parsers/hero-banner.js
  function parse(element, { document }) {
    const bgImg = element.querySelector(
      ".FeatureContentLayoutSimple-background-large img, .ContentLayoutCarousel-background-large img, .FeatureContentLayoutSimple-background-medium img, .ContentLayoutCarousel-background-medium img"
    );
    const heading = element.querySelector("h1, h2");
    const description = element.querySelector("p.copy, .copy.copy-large, .swiper-slide-content .copy");
    const ctaLinks = Array.from(element.querySelectorAll(
      "a.Button, a.Button-primary, a.Button-outline, .ContentLayoutCarousel-primaryButton"
    ));
    const cells = [];
    if (bgImg) {
      cells.push([bgImg]);
    }
    const contentCell = [];
    if (heading) contentCell.push(heading);
    if (description) contentCell.push(description);
    contentCell.push(...ctaLinks);
    if (contentCell.length > 0) {
      cells.push(contentCell);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-feature.js
  function parse2(element, { document }) {
    const cardElements = element.querySelectorAll(".FeatureGrid4Up-card");
    const cells = [];
    cardElements.forEach((card) => {
      const title = card.querySelector(".Button-secondary, span.Button");
      const description = card.querySelector("p.copy");
      const cellContent = [];
      if (title) {
        const h3 = document.createElement("h3");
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
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-feature", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-product.js
  function parse3(element, { document }) {
    const slides = element.querySelectorAll(".swiper-slide:not(.swiper-slide-duplicate)");
    const cells = [];
    slides.forEach((slide) => {
      const img = slide.querySelector(".slide-image img, .slide-image picture img");
      const titleEl = slide.querySelector(".slide-cta, span.slide-cta");
      const description = slide.querySelector("p.slide-body");
      const link = slide.querySelector("a.slide-link");
      if (!titleEl && !description) return;
      const imageCell = [];
      if (img) {
        imageCell.push(img);
      }
      const textCell = [];
      if (titleEl && link) {
        const h3 = document.createElement("h3");
        const a = document.createElement("a");
        a.href = link.href;
        a.textContent = titleEl.textContent.trim();
        h3.appendChild(a);
        textCell.push(h3);
      } else if (titleEl) {
        const h3 = document.createElement("h3");
        h3.textContent = titleEl.textContent.trim();
        textCell.push(h3);
      }
      if (description) {
        textCell.push(description);
      }
      if (textCell.length > 0) {
        cells.push([imageCell.length > 0 ? imageCell : "", textCell]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-product", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-logo.js
  function parse4(element, { document }) {
    const partnerItems = element.querySelectorAll(".partners__list--card");
    const cells = [];
    partnerItems.forEach((item) => {
      const img = item.querySelector("img");
      const link = item.querySelector("a");
      if (!img) return;
      const imageCell = [img];
      const textCell = [];
      if (link && link.href) {
        const a = document.createElement("a");
        a.href = link.href;
        a.textContent = link.title || "Learn more";
        textCell.push(a);
      }
      cells.push([imageCell, textCell.length > 0 ? textCell : ""]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-logo", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-resource.js
  function parse5(element, { document }) {
    const cardItems = element.querySelectorAll(".CardLayout-card");
    const cells = [];
    cardItems.forEach((card) => {
      const img = card.querySelector(".card-thumb img, .card-thumb picture img");
      const eyebrow = card.querySelector(".card-eyebrow");
      const titleEl = card.querySelector(".card-title");
      const description = card.querySelector("p.card-body");
      const link = card.querySelector("a");
      const imageCell = [];
      if (img) {
        imageCell.push(img);
      }
      const textCell = [];
      if (eyebrow) {
        const em = document.createElement("em");
        em.textContent = eyebrow.textContent.trim();
        textCell.push(em);
      }
      if (titleEl) {
        const h3 = document.createElement("h3");
        if (link && link.href) {
          const a = document.createElement("a");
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
        cells.push([imageCell.length > 0 ? imageCell : "", textCell]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-resource", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-highlight.js
  function parse6(element, { document }) {
    const img = element.querySelector(".ContentLayoutMedia-imageContainer img");
    const eyebrow = element.querySelector(".Eyebrow");
    const heading = element.querySelector("h2");
    const description = element.querySelector("p.copy");
    const ctaLink = element.querySelector(".ContentLayoutMedia--buttongroup a.Button");
    const col1 = [];
    if (img) {
      col1.push(img);
    }
    const col2 = [];
    if (eyebrow) {
      const em = document.createElement("em");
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
    cells.push([col1.length > 0 ? col1 : "", col2.length > 0 ? col2 : ""]);
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-highlight", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/seagate-cleanup.js
  var TransformHook = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === TransformHook.beforeTransform) {
      WebImporter.DOMUtils.remove(element, [
        "#onetrust-consent-sdk",
        ".ot-sdk-container",
        '[class*="onetrust"]',
        ".uwy",
        ".uw-sl",
        ".uw-s10-bottom-ruler-guide",
        ".uw-s10-right-ruler-guide",
        ".uw-s10-left-ruler-guide",
        ".uw-s10-reading-guide",
        ".uw-s12-tooltip",
        ".uwaw-dictionary-tooltip",
        "iframe.uwif"
      ]);
    }
    if (hookName === TransformHook.afterTransform) {
      WebImporter.DOMUtils.remove(element, [
        "header.PrimaryNavEComm",
        "section.Footer",
        ".LoginModal",
        ".Search",
        "noscript",
        "iframe",
        "link"
      ]);
      element.querySelectorAll("*").forEach((el) => {
        el.removeAttribute("data-cmp-data-layer-enabled");
        el.removeAttribute("data-viewport");
        el.removeAttribute("data-direction");
        el.removeAttribute("data-uw-rm-skl");
      });
    }
  }

  // tools/importer/transformers/seagate-sections.js
  var TransformHook2 = { beforeTransform: "beforeTransform", afterTransform: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === TransformHook2.afterTransform) {
      const { document } = payload;
      const sections = payload.template && payload.template.sections;
      if (!sections || sections.length < 2) return;
      const reversedSections = [...sections].reverse();
      reversedSections.forEach((section, reverseIndex) => {
        const originalIndex = sections.length - 1 - reverseIndex;
        const selectorList = Array.isArray(section.selector) ? section.selector : [section.selector];
        let sectionEl = null;
        for (const sel of selectorList) {
          sectionEl = element.querySelector(sel);
          if (sectionEl) break;
        }
        if (!sectionEl) return;
        if (section.style) {
          const sectionMetadataBlock = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          if (sectionEl.nextSibling) {
            sectionEl.parentNode.insertBefore(sectionMetadataBlock, sectionEl.nextSibling);
          } else {
            sectionEl.parentNode.appendChild(sectionMetadataBlock);
          }
        }
        if (originalIndex > 0) {
          const hr = document.createElement("hr");
          sectionEl.parentNode.insertBefore(hr, sectionEl);
        }
      });
    }
  }

  // tools/importer/import-solutions-data-page.js
  var parsers = {
    "hero-banner": parse,
    "cards-feature": parse2,
    "cards-product": parse3,
    "cards-logo": parse4,
    "cards-resource": parse5,
    "columns-highlight": parse6
  };
  var PAGE_TEMPLATE = {
    name: "solutions-data-page",
    description: "Seagate solutions data page for big data storage solutions",
    urls: [
      "https://www.seagate.com/solutions/data/big-data/"
    ],
    blocks: [
      {
        name: "hero-banner",
        instances: [".feature_content_simple"]
      },
      {
        name: "cards-feature",
        instances: [".content_layout_feature_grid_4up"]
      },
      {
        name: "cards-product",
        instances: [".card_layout_product_highlight_slider"]
      },
      {
        name: "cards-logo",
        instances: [".card_layout_partners"]
      },
      {
        name: "cards-resource",
        instances: [".cardlayout"]
      },
      {
        name: "columns-highlight",
        instances: [".content_layout_media"]
      }
    ],
    sections: [
      {
        id: "section-1",
        name: "Hero",
        selector: ".feature_content_simple",
        style: null,
        blocks: ["hero-banner"],
        defaultContent: []
      },
      {
        id: "section-2",
        name: "Feature Grid",
        selector: ".content_layout_feature_grid_4up",
        style: null,
        blocks: ["cards-feature"],
        defaultContent: [".FeatureGrid4Up-ctaContainer > h2", ".FeatureGrid4Up-ctaContainer > p"]
      },
      {
        id: "section-3",
        name: "AI Banner",
        selector: ".contentlayoutcarousel",
        style: null,
        blocks: ["hero-banner"],
        defaultContent: []
      },
      {
        id: "section-4",
        name: "Whitepaper Highlight",
        selector: ".content_layout_media",
        style: null,
        blocks: ["columns-highlight"],
        defaultContent: []
      },
      {
        id: "section-5",
        name: "Recommended Products",
        selector: ".card_layout_product_highlight_slider",
        style: null,
        blocks: ["cards-product"],
        defaultContent: []
      },
      {
        id: "section-6",
        name: "Partners",
        selector: ".card_layout_partners",
        style: null,
        blocks: ["cards-logo"],
        defaultContent: []
      },
      {
        id: "section-7",
        name: "Recommended Resources",
        selector: ".cardlayout",
        style: null,
        blocks: ["cards-resource"],
        defaultContent: [".CardLayout-heading > h2"]
      },
      {
        id: "section-8",
        name: "CTA Band",
        selector: ".content_layout_centered",
        style: null,
        blocks: [],
        defaultContent: [".ContentLayoutCentered h2", ".ContentLayoutCentered p", ".ContentLayoutCentered--buttongroup a"]
      }
    ]
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
    transformers.forEach((transformerFn) => {
      try {
        transformerFn.call(null, hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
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
            section: blockDef.section || null
          });
        });
      });
    });
    return pageBlocks;
  }
  var import_solutions_data_page_default = {
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "")
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_solutions_data_page_exports);
})();
