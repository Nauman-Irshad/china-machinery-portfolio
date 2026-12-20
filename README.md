# EastBridge Machinery (working name)

Responsive static B2B portfolio for a China-based pre-owned food-processing equipment shop. Includes all seven supplied technical reference images, a searchable and filterable catalog, machine detail dialogs, a persistent quote shortlist, destination selector and downloadable quotation requests.

## Preview
Open `index.html` or run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Configure before going live
- Edit `window.COMPANY` in `catalog.js` with the registered business brand and authorized business email, WhatsApp number (international digits only) and/or WeChat ID.
- Replace technical reference illustrations with verified current machine photos, or keep them as clearly marked supplementary illustrations.
- Verify all dimensions, model numbers, capacity, voltage, condition, quantity, price and shipping terms with the physical seller; inconsistent dimensions from source drawings are not advertised as confirmed.
- The quotation form runs in the browser. It prepares text for copy/download or opens an authorized contact method when configured. It does not send information to any server or claim an enquiry was submitted.

## GitHub Pages
Create a new repository, push this folder's contents to the `main` branch, then in Settings → Pages choose Deploy from a branch, `main`, `/ (root)`, and Save. The site is dependency-free and uses relative image and script paths. Only publish images and business contact information that you have permission to share.
