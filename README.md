# sludgeWorm

A lightweight Chrome extension prototype that filters low-signal AI/search-engine clutter from Google search results.

## Purpose

sludgeWorm experiments with reducing distraction and information sludge in modern search pages by hiding low-value interface elements such as:

- AI overviews
- Sponsored sections
- Related searches
- “People also ask”
- Other low-signal content blocks

## Current Status

Early prototype.

Currently works through a Manifest V3 content script that scans Google search result pages and hides matching elements.

## Files

- `manifest.json` — Chrome extension configuration
- `content.js` — filtering logic and DOM scanning

## Installation

1. Download or clone the repository
2. Open Chrome
3. Go to:

```text
chrome://extensions
4. Enable Developer Mode
5. Click "Load unpacked"
6. Select the folder containing manifest.json
