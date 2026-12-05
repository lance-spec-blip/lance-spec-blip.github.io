# Lance | Quantum Algorithm Developer & Chemist Portfolio

* **GitHub Repository URL:** https://github.com/lance-spec-blip/lance-spec-blip.github.io
* **Published Website URL:** https://lance-spec-blip.github.io/

## Project Overview
A responsive, mobile-first personal portfolio website about bridging physical chemistry and quantum computing.

## Technologies Used
* **HTML5:** Semantic elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), accessible ARIA tablist controls, and validated form controls.
* **CSS3:** Mobile-first stylesheet (`style.css`) using Flexbox, CSS Grid, `@media (min-width: 768px)` breakpoints, custom focus indicators (`:focus-visible`), and Dark/Light theme variables.
* **JavaScript:** (`script.js`) handling `JSON.stringify`/`JSON.parse` project rendering, accessible mobile navigation toggling, interactive About tabs, `localStorage` theme persistence, and client-side contact form validation.
* **Icons & Typography:** Google Fonts (`Poppins`) and Font Awesome 6.

## Key Features
1. **Responsive Mobile-First Layout:** Adapts cleanly across mobile (`375px`), tablet (`768px`), and desktop (`1280px`) viewports without horizontal overflow.
2. **Dark & Light Mode Toggle:** Switches between a dark theme and a high-contrast light theme while keeping a persistent dark navigation bar and saving the user's preference in `localStorage`.
3. **Accessibility-First Design:** Includes a keyboard skip-to-content link, `44px` minimum touch targets, semantic labels, and WCAG-compliant color contrast.
4. **Dynamic Project Cards & Interactive Tabs:** Renders project cards dynamically via JavaScript loops and switches between Research Focus, Experience, and Education panels.
5. **Custom Contact Form Validation:** Validates name patterns, email syntax, topic selection, message length, and data-privacy consent with inline error feedback.

## How to Run Locally
1. Clone or download the repository to your computer.
2. Open `index.html` directly in any modern web browser, or serve the folder locally using VS Code Live Server.

## Performance Optimization & Browser Testing

### Test Environment
* **Browser:** Google Chrome

### Lighthouse Audit Scores
| Device Mode | Performance | Accessibility | Best Practices | SEO |
| :--- | :---: | :---: | :---: | :---: |
| **Mobile** | [76] | [97] | [96] | [100] |
| **Desktop** | [98] | [97] | [96] | [100] |

### Optimization Measures Implemented & Verified
1. Converted all visual assets to compressed `.jpg` files.
2. Applied `loading="lazy"` to images below the header (`about.jpg` and dynamically rendered project cards) while keeping the hero and logo assets eager-loaded for fast initial rendering.
3. Loaded `script.js` with `defer` so DOM parsing is uninterrupted, and added `rel="preconnect"` hints for Google Fonts (`Poppins`) to speed up font loading.
4. Removed duplicate and overridden selectors in `style.css` to keep stylesheet parsing.