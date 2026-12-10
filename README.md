# ASL Academy

A bilingual (English / Arabic) landing page for **ASL Academy**, an online academy that teaches English from A1 first steps up to advanced levels. It's a pure front-end site with no backend and no build step.

## 🌟 Features

- **English ⇄ Arabic** switcher with full **RTL** layout. The choice is saved in `localStorage` and the `<html lang>` attribute is updated for screen readers and SEO.
- **Animated book preloader** with page-flip keyframes generated in JavaScript
- **Course cards with detail modals** that close on the ✕ button, an overlay click or `Esc`
- **GSAP** hero entrance animations, plus magnetic and parallax hover effects
- **Reveal-on-scroll** sections (IntersectionObserver), with `prefers-reduced-motion` respected
- **Sticky navigation** and a responsive mobile menu
- **Floating contact menu**: WhatsApp, Telegram, TikTok, Facebook and email
- **Installable** web app manifest

## 🛠️ Tech Stack

| | |
|---|---|
| Markup / styles | HTML5, CSS3 (custom properties, Flexbox, Grid, media queries) |
| Logic | Vanilla JavaScript (ES modules) |
| Animation | [GSAP 3.12](https://gsap.com/) + ScrollTrigger |
| Icons | Ionicons |
| Font | Rubik (Google Fonts) |

## 🚀 Run locally

No install needed. Serve the repo root, since the page loads ES modules and `../assets`:

```bash
git clone https://github.com/hossam43/Asl-academy.git
cd Asl-academy
npm start          # = npx serve .
```

Then open `http://localhost:3000`. The root `index.html` redirects to `src/index.html`.

## 📁 Project Structure

```
Asl-academy/
├── index.html                  # redirect → src/index.html
├── manifest.webmanifest        # PWA manifest
├── assets/
│   ├── icons/                  # favicons, contact icons
│   └── images/                 # logo, hero, courses, partners
└── src/
    ├── index.html              # the landing page
    ├── main.js                 # nav, preloader, modals, animations, language switch
    ├── translations.js         # all English + Arabic strings
    ├── intersectionObserver.js # reusable reveal-on-scroll helper
    └── css/
        ├── general.css         # reset, variables, typography, buttons
        ├── styles.css          # section styles
        └── queries.css         # responsive breakpoints
```

## ✏️ Customization

### Add or edit text in both languages
Every translatable element has a `data-i18n` key:

```html
<p data-i18n="heroDescription">Explore personalized English courses…</p>
```

```js
// src/translations.js
export default {
  en: { heroDescription: "Explore personalized English courses…" },
  ar: { heroDescription: "استكشف دورات اللغة الإنجليزية…" },
};
```

If a key is missing in one language, the original HTML text stays.

### Add a course
Copy one of the `.course` cards in `src/index.html` and give its texts new `data-i18n` keys.

## 👤 Author

**Hossam Ayman** · [Portfolio](https://master--hossam-ayman.netlify.app/) · [GitHub](https://github.com/hossam43)
