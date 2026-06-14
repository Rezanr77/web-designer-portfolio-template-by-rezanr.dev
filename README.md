# [AM] Portfolio Template — README

A clean, modern designer portfolio template with dark/light theme, typing animation, scroll-spy navigation, skill bars, and a contact form. Built with vanilla HTML, CSS, and JavaScript.

---

## 1. Introduction

This template is designed for **UI/UX designers, product designers, and digital creatives** who want a professional, customisable portfolio without a framework or build step. Open `index.html` in a browser — no installation required.

**Features:**
- Dark mode default with one-click light mode toggle
- Typing animation (hero section)
- Scroll-spy active nav links
- Animated skill bars (triggered on scroll)
- Scroll reveal animations
- 3D tilt effect on hero card
- Cursor aura glow (desktop only)
- Fully responsive (mobile, tablet, desktop)
- Contact form with success state
- Accessible markup (aria labels, keyboard focus)

---

## 2. File Structure

```
portfolio/
├── index.html          ← All HTML sections
├── css/
│   └── style.css       ← All styles, CSS variables, themes
├── js/
│   └── main.js         ← All interactions and animations
└── README.md           ← This file
```

---

## 3. How to Edit Each Section

### Navbar
- **Logo:** Find `.navbar__logo` in `index.html`. Change `AM` to your initials or name.
- **Links:** Edit the `<li>` items inside `.navbar__links`. The `data-section` attribute must match the `id` of the target section.
- **Add a link:** Copy a `<li>` element, update the `href` and `data-section`, and add a matching section `id` in the HTML.
- **Do NOT touch:** The scroll-spy logic in `main.js` reads `data-section` attributes. Keep these in sync with your section `id` values.

### Hero
- **Headline:** Edit the `<h1 class="hero__title">` text.
- **Typing words:** In `main.js`, find the `typingWords` array and add, remove, or rename items.
- **Description:** Edit the `<p class="hero__description">` text.
- **Buttons:** Change button text and `href` attributes directly in the HTML.
- **Eyebrow pill text:** Edit the text inside `.hero__eyebrow` (the "Available for freelance" badge).

### About
- **Photo:** Replace the `<div class="about__avatar">` SVG placeholder with an `<img>` tag pointing to your photo. Recommended size: **600 × 800px**.
- **Bio:** Edit the two `<p class="about__bio">` paragraphs.
- **Tools:** Add or remove `<span class="about__tool">` items inside `.about__tools-row`.
- **Badge:** Change the `5+` number and "Years Experience" text inside `.about__badge`.
- **CV link:** Update the `href` on the `<a>` button and ensure the `download` attribute is present for file downloads.

### Services
- **Add a card:** Copy any `.service-card` block and paste it inside `.services__grid`. Update the icon SVG, title, and description.
- **Remove a card:** Delete the entire `.service-card` block.
- **Change an icon:** Replace the SVG inside `.service-card__icon` with any inline SVG (viewBox="0 0 40 40" recommended).
- **Change description:** Edit the `<p class="service-card__text">` content.

### Skills
- **Tool bars:** Each `.skills__tool` has a `data-pct` attribute on the `.skills__bar` div. Change the number (0–100) to adjust the bar fill.
- **Add a tool:** Copy a `.skills__tool` block, update the name and `data-pct` value.
- **Design skill items:** Each `.skills__item` contains an icon, a name (`.skills__item-name`), and a description (`.skills__item-desc`). Edit these directly.
- **Add a skill:** Copy a `.skills__item` block and paste inside `.skills__design`.

### Projects
- **Thumbnails:** Replace the `.project-mockup` div inside `.project-card__image` with an `<img>` tag. Recommended sizes: **800 × 450px** (regular cards), **1200 × 700px** (featured card).
- **Add a project:** Copy a `.project-card` block and paste inside `.projects__grid`.
- **Remove a project:** Delete the entire `.project-card` block.
- **Links:** Update the `href` on the "View Case Study" and "View Prototype" buttons.
- **Tags:** Add or remove `<span class="tag">` items inside `.project-card__tags`.
- **Featured card:** The `.project-card--featured` class makes a card span both columns with a side-by-side layout. Only one card should have this class.

### Contact
- **Form fields:** Add or remove `.form-group` blocks inside `.contact__form`. Match `id` and `for` attributes.
- **Social links:** Update the `href` on each `.contact__icon` anchor. Change the icon SVG or the `<span>` label text.
- **Add a social:** Copy a `.contact__icon` block with its SVG and label.
- **Availability text:** Edit the span inside `.contact__availability`.
- **⚠️ Important — Making the contact form actually send emails:**
  The form currently shows a visual success message but does **not** send any emails. To make it functional, you need to connect it to a free service called **Formspree**:
  1. Go to [formspree.io](https://formspree.io) and create a free account using your email address.
  2. Create a new form — Formspree will give you a unique endpoint URL like `https://formspree.io/f/xyzabc`.
  3. Open `index.html`, find `<form class="contact__form"` and add your endpoint as the action:
     ```html
     <form class="contact__form" action="https://formspree.io/f/YOUR_ID" method="POST">
     ```
  4. Open `js/main.js` and delete the entire `contactForm` event listener block (section 9) so it doesn't interfere.
  
  After this, every message a visitor submits will land directly in **your email inbox**. Formspree's free plan allows 50 submissions per month.

---

## 4. How to Add/Remove Cards

| Section  | Element class       | Action                                       |
|----------|---------------------|----------------------------------------------|
| Services | `.service-card`     | Copy/paste/delete inside `.services__grid`   |
| Skills   | `.skills__item`     | Copy/paste/delete inside `.skills__design`   |
| Skills   | `.skills__tool`     | Copy/paste/delete inside `.skills__tools`    |
| Projects | `.project-card`     | Copy/paste/delete inside `.projects__grid`   |

---

## 5. How to Change Colors

All colors are CSS custom properties in `css/style.css` under `:root, .theme-dark` (dark mode) and `.theme-light` (light mode).

```css
/* Key variables */
--bg-color:      /* Page background */
--bg-secondary:  /* Section alternate backgrounds */
--bg-card:       /* Card backgrounds */
--text-color:    /* Primary text */
--text-muted:    /* Secondary / label text */
--accent-color:  /* Primary accent (violet by default) */
--accent-light:  /* Softer accent for text */
--border-color:  /* Card and input borders */
```

Change `--accent-color` to any hex value to retheme the whole site in one edit.

### Set default theme in code
- **Dark mode default:** Add `class="theme-dark"` to `<body>` (this is the current default).
- **Light mode default:** Change to `class="theme-light"` on `<body>`.

---

## 6. How to Change Fonts

The site uses three Google Fonts:
- **Space Grotesk** — headings and UI labels
- **Inter** — body text
- **JetBrains Mono** — mono/code tags

To swap fonts:
1. Update the Google Fonts `<link>` in `<head>` of `index.html`.
2. In `style.css`, replace `'Space Grotesk'` with your display font and `'Inter'` with your body font in the relevant `font-family` declarations.

---

## 7. How to Replace Images

Replace the placeholder SVG in `.about__image` with:
```html
<img src="images/your-photo.jpg" alt="Your Name" />
```

Replace project mockup divs with:
```html
<img src="images/project-thumbnail.jpg" alt="Project name" />
```

**Recommended sizes:**
| Location        | Size           |
|-----------------|----------------|
| About photo     | 600 × 800 px   |
| Project card    | 800 × 450 px   |
| Featured card   | 1200 × 700 px  |

Place images in an `/images` folder next to `index.html`.

---

## 8. How to Change Social Links

Find the `.contact__socials` section in `index.html`. Each link is an `<a class="contact__icon">`:

```html
<a href="YOUR_LINK_HERE" class="contact__icon" aria-label="Platform Name">
  <!-- SVG icon -->
  <span>Platform Name</span>
</a>
```

Update `href` to your profile URL. To add a new social, copy the block and update the SVG and label.

---

## 9. How to Enable/Disable Typing Animation

In `js/main.js`, find the `typingWords` array:

```js
const typingWords = [
  'Landing pages',
  'SaaS dashboards',
  'Portfolio websites',
  'Design systems',
  'Mobile apps',
];
```

- **Add a word:** Push a new string to the array.
- **Remove a word:** Delete the string.
- **Disable entirely:** Remove the `<span class="hero__typing" id="typingEl">` and `<span class="hero__cursor">` from the hero HTML, and delete the `typeLoop` function from `main.js`.

---

## 10. How to Deploy

### GitHub Pages
1. Push this folder to a GitHub repository.
2. Go to Settings → Pages.
3. Under "Source", select your main branch and `/ (root)`.
4. Your site will be live at `https://yourusername.github.io/repo-name`.

### Netlify
1. Drag and drop the entire portfolio folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
2. Netlify will give you a live URL instantly.
3. Connect your GitHub repo for automatic deploys on push.

### Vercel
1. Install the Vercel CLI: `npm i -g vercel`
2. Run `vercel` from the portfolio folder.
3. Follow the prompts — no build configuration needed for static HTML.

---

*Built with HTML, CSS, and vanilla JavaScript. No frameworks, no build step, no dependencies.*
