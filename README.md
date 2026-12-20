# EastBridge Machinery
Responsive B2B equipment catalog for a China-based pre-owned food processing machinery shop.

## Features
- Equipment categories, searchable and sortable seven-machine catalog, shareable technical detail links.
- Suggested production-line equipment combinations.
- Quote shortlist saved locally and product-specific price/video requests.
- Regional destination enquiries, condition/inspection guidance and export planning.
- Responsive, accessible layout; no external JavaScript dependencies.

## Configuration
Edit `window.COMPANY` in `catalog.js` with the official company name, email, international WhatsApp number and WeChat ID. External machine photographs are clearly credited representative examples, not verified inventory photos; commercial image reuse permission has not been verified. Replace them with your own authorized stock photos before commercial promotion. Original technical drawings are retained as references and fallbacks. Confirm the actual machine's specs, model, voltage, condition, price and stock before publication. Replace or supplement drawings with actual photos and verified operating videos when supplied.

The quote form prepares text locally and enables copy/download. It opens WhatsApp or email only if a real business contact has been configured. It does not send to an external backend.

## Preview/deploy
Run `python3 -m http.server 8000` in this directory. GitHub Pages publishes this dependency-free site from main / root (when enabled).
