# Single Page Migration Plan

## Overview
Migrate a single page from an external website to AEM Edge Delivery Services. This will use the full site migration workflow which handles page analysis, block mapping, import infrastructure generation, and content import.

## Prerequisites
- **Page URL**: A specific URL must be provided before execution begins. Please share the exact URL you'd like to migrate when we proceed.
- Local preview server running at localhost:3000

## Migration Steps

### Phase 1: Site & Page Analysis
- [ ] Receive the target page URL from user
- [ ] Analyze the page structure (sections, content sequences, block candidates)
- [ ] Capture screenshots of the original page for comparison
- [ ] Identify block variants needed (hero, cards, columns, etc.)

### Phase 2: Block Mapping & Catalog
- [ ] Check available blocks in the project's block library
- [ ] Map page content sections to appropriate EDS blocks
- [ ] Identify any custom block variants required
- [ ] Create page template with block mappings

### Phase 3: Import Infrastructure
- [ ] Generate block parsers for each identified block type
- [ ] Create page transformer for the page template
- [ ] Build the import script combining parsers and transformer

### Phase 4: Content Import
- [ ] Execute the import script against the target URL
- [ ] Generate the HTML content file in the content directory
- [ ] Verify the generated content structure

### Phase 5: Verification & Refinement
- [ ] Preview the migrated page locally
- [ ] Compare visual output against the original page
- [ ] Fix any styling or structural issues
- [ ] Confirm final result with user

## Checklist
- [ ] User provides the target page URL
- [ ] Page analysis completed
- [ ] Block variants identified and mapped
- [ ] Import infrastructure generated
- [ ] Content successfully imported
- [ ] Local preview matches original page
- [ ] User approves the migration result

---

> **Note:** To execute this plan, exit plan mode and provide the URL of the page you'd like to migrate. The migration skill will guide you through each step automatically.
