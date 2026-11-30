# SEA SHARK IMPORT AND EXPORT PRIVATE LIMITED
## Corporate Multi-Page Website

A premium, modern, responsive, and SEO-optimized multi-page corporate website built with pure semantic **HTML5**, **CSS3**, and **Vanilla JavaScript** for **SEA SHARK IMPORT AND EXPORT PRIVATE LIMITED**.

The website positions the company as an international trading entity engaged in product sourcing, cross-border import/export business, and airline cargo logistics.

---

## 1. Project Directory Structure

```text
SEA-SHARK-WEBSITE/
│
├── index.html                  # Homepage (Carousel, About, Global Trade, Products, Air Cargo, etc.)
├── about.html                  # Corporate Profile, Activities, Vision & Mission, Approach
├── products.html               # Product Catalogue (Fresh Grapes, Green Chillies, Fresh Produce)
├── logistics.html              # Air Cargo & International Logistics Coordination & 4-Step Process
├── contact.html                # Corporate Channels & Validated Business Enquiry Form
├── robots.txt                  # Search Engine Crawling Directives
├── sitemap.xml                 # XML Sitemap for Search Engines
│
├── css/
│   ├── style.css               # Core Design System, Variables, Layouts & Components
│   ├── responsive.css          # Breakpoints (320px, 375px, 425px, 768px, 992px, 1200px, 1440px)
│   └── animations.css          # Subtle CSS Animations, Scroll Reveals & Reduced-Motion support
│
├── js/
│   ├── main.js                 # Central Config, Sticky Header, Mobile Drawer, WhatsApp, Scroll Observer
│   ├── carousel.js             # Hero Carousel: Auto-play, Pause on Hover, Touch/Swipe, Keyboard Nav
│   └── contact.js              # Business Enquiry Form Validation & Backend API Integration Point
│
├── assets/
│   ├── images/
│   │   ├── logo.svg            # Dedicated Company Logo Placeholder (Navbar)
│   │   ├── logo-footer.svg     # Dedicated Company Logo Placeholder (Dark Footer)
│   │   ├── favicon.svg         # Favicon Icon
│   │   ├── hero/               # 4 High-Resolution Commercial Photography Banners
│   │   ├── products/           # Fresh Grapes, Fresh Green Chillies, Fresh Produce
│   │   ├── logistics/          # Air Cargo Aircraft, Airport Cargo, Freight Handling
│   │   ├── about/              # Company Overview & Business Approach Photography
│   │   └── banners/            # Inbound Import & Outbound Export Operational Imagery
│   │
│   └── icons/                  # Vector SVG Motifs
│
└── README.md                   # Complete Documentation & Maintenance Guide
```

---

## 2. Brand Colour System

The design strictly follows the corporate color distribution:

| Element | Exact Hex Code | Usage |
|---|---|---|
| **Header / Navbar** | `#FFFFFF` | Background for desktop & mobile navigation |
| **Navigation text** | `#002050` | Primary navigation typography |
| **Hero heading** | `#002050` / `#FFFFFF` | High contrast on dark overlays |
| **Hero highlighted text** | `#F07000` | Accent eyebrows and highlighted terms |
| **Primary CTA button** | `#F07000` | Conversion buttons & enquiry actions |
| **Primary CTA hover** | `#D95F00` | Smooth transition hover state |
| **Secondary button** | `#002050` | Navy anchor actions & secondary CTAs |
| **Service icons** | `#0080D0` | High-visibility corporate blue service badges |
| **Service background** | `#F4F8FC` | Subtle contrast section background |
| **Main text** | `#26364A` | High-legibility body typography |
| **Footer background** | `#002050` | Premium dark navy corporate footer |
| **Footer headings** | `#FFFFFF` | Clean white footer headings |
| **WhatsApp Brand** | `#25D366` | Floating circular enquiry action button |

---

## 3. How to Run the Website Locally

Since the project uses pure HTML5, CSS3, and Vanilla JavaScript with no external framework dependencies:

### Option A: Double-Click or Open Directly
1. Navigate to the project root directory.
2. Double-click `index.html` to open it directly in any modern web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Safari).

### Option B: Local Web Server (Recommended)
Using Node.js:
```bash
npx serve .
# or
npx http-server . -p 8080
```
Then visit `http://localhost:8080` in your browser.

---

## 4. How to Update Corporate Details & Contact Info

All dynamic configuration and business constants are centralized in [js/main.js](file:///c:/Users/user/Desktop/TSCG_Projects/Imports-and-Exports/js/main.js):

```javascript
window.SEA_SHARK_CONFIG = {
  companyName: 'SEA SHARK IMPORT AND EXPORT PRIVATE LIMITED',
  tagline: 'International Trade & Air Cargo Transportation',
  phoneDisplay: '+91 [CLIENT TO PROVIDE]',
  phoneRaw: '+910000000000',
  whatsappNumber: '+910000000000', // International format e.g. 919876543210
  whatsappDefaultMessage: 'Hello SEA SHARK Team, I am interested in your import/export services and product sourcing. Please share more details.',
  email: 'info@seashark.example.com',
  address: 'Corporate Trade Office, India [CLIENT TO PROVIDE OFFICIAL ADDRESS]',
  workingHours: 'Monday - Saturday: 9:00 AM - 6:00 PM IST'
};
```

Update this object to reflect changes across the application and floating WhatsApp integration. In addition, replace the text placeholders in the HTML files (`contact.html`, `index.html`, etc.) where marked `[CLIENT TO PROVIDE]`.

---

## 5. How to Replace the Company Logo

1. **Dedicated Placeholder**: The website uses vector SVG logo files at:
   - `assets/images/logo.svg` (Header)
   - `assets/images/logo-footer.svg` (Dark Footer)
2. **Replacing with Client Logo**:
   - Save the official client logo as `assets/images/logo.png` or `assets/images/logo.svg`.
   - Update the `src` attribute on `<a class="site-logo">` in `index.html`, `about.html`, `products.html`, `logistics.html`, and `contact.html`.
   - Recommended dimensions: 220px width by 48px–56px height (transparent background).

---

## 6. How to Replace Image Placeholders

All commercial photographs are stored in `assets/images/`:
- **Hero Carousel Banners**: `assets/images/hero/` (Recommended size: 1920x1080px)
- **Product Photography**: `assets/images/products/` (Recommended size: 800x600px)
- **Logistics & Air Cargo**: `assets/images/logistics/` (Recommended size: 1200x800px)
- **About & Approach**: `assets/images/about/` (Recommended size: 1200x800px)

Simply overwrite the corresponding files with final client-approved photographs retaining the same file names, or update the `src` paths in the HTML files.

---

## 7. How to Add Additional Product Categories

To add a new product category (e.g., Seasonal Mangoes or Pomegranates):
1. Open `products.html`.
2. Duplicate one of the `<article class="product-card">` elements in Section 2.
3. Update the product image, heading, and description.
4. Update the enquiry link:
   ```html
   <a href="contact.html?product=Product%20Name&type=Product%20Enquiry" class="btn btn-primary">Enquire About Product</a>
   ```
5. In `contact.html`, add the new product to the `<select id="productOfInterest">` dropdown.

---

## 8. Business Enquiry Form & Backend Integration

The enquiry form in [contact.html](file:///c:/Users/user/Desktop/TSCG_Projects/Imports-and-Exports/contact.html) features complete client-side validation for:
- Required fields
- Valid email format
- Valid international phone formatting
- Enquiry type selection

In [js/contact.js](file:///c:/Users/user/Desktop/TSCG_Projects/Imports-and-Exports/js/contact.js), there is a designated integration point:
```javascript
/**
 * BACKEND INTEGRATION POINT:
 * Replace this simulation with your actual API endpoint or form submission handler
 * e.g., fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(formData) })
 */
```
To connect with EmailJS, Formspree, PHP mailer, or an internal CRM API, replace the `setTimeout` block with your fetch request.

---

## 9. SEO & Metadata Details

- **Page Titles & Meta Descriptions**: Specific, non-duplicate metadata on all 5 pages.
- **Canonical URLs**: Configured on every page.
- **Open Graph & Twitter Cards**: Integrated for social and enterprise previews.
- **Schema.org Structured Data**:
  - `Organization` on `index.html`
  - `AboutPage` on `about.html`
  - `ItemList` / `Product` on `products.html`
  - `Service` on `logistics.html`
  - `ContactPage` on `contact.html`
- **Sitemap & Robots**: `sitemap.xml` and `robots.txt` prepared at the root.

---

## 10. Quality & Compliance Checklist

- [x] Pure HTML5, CSS3, Vanilla JS (Zero external frameworks/libraries).
- [x] Brand colors strictly matched to specification table.
- [x] All 5 pages fully implemented with consistent navigation and footer.
- [x] 4-banner Hero Carousel with auto-play, touch swipe, and hover pause.
- [x] Floating WhatsApp button with prefilled enquiry message.
- [x] Responsive layout tested for 320px, 375px, 425px, 768px, 1024px, 1440px, 1920px.
- [x] Factual content without invented awards, ratings, or fake reviews.
- [x] Zero broken links or missing images.
