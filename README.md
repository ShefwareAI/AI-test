# AI-test

A static one-page website for a digital marketing agency, built with plain HTML, CSS and JavaScript. It has no build step and no dependencies.

## Features

- Responsive hero, services, process, stats, testimonials and contact sections
- Mobile navigation menu
- Scroll animations and animated counters
- Testimonial slider
- Contact form with client-side validation

## Project structure

```
AI-test/
├── index.html        # Page structure and content
├── css/
│   └── styles.css    # Styling and responsive layout
├── js/
│   └── script.js     # Menu, animations, slider and form validation
└── README.md
```

## Getting started

### Requirements

- A modern web browser (Chrome, Firefox, Edge or Safari)
- Optional: Python 3, Node.js or VS Code, if you prefer a local web server

### Option 1: Open the file directly

1. Download or clone the repository:
   ```bash
   git clone https://github.com/swsundar74-sketch/AI-test.git
   ```
2. Open the `AI-test` folder.
3. Double-click `index.html`, or drag it into your browser.

### Option 2: Run a local server

A local server is closer to how the site will behave when published.

**Python 3:**

```bash
cd AI-test
python -m http.server 8000
```

**Node.js:**

```bash
cd AI-test
npx serve .
```

**VS Code:** install the "Live Server" extension, then right-click `index.html` and choose *Open with Live Server*.

Then open <http://localhost:8000> (or the address shown by your tool) in your browser.

## Customising the site

- **Content:** edit the text, services, stats, testimonials and contact details in `index.html`. The current values are placeholders.
- **Colours and layout:** change the variables and rules in `css/styles.css`.
- **Behaviour:** adjust menu, animation and slider settings in `js/script.js`.

## Connecting the contact form

The form validates input and shows a thank-you message, but it does not send emails yet. To receive enquiries, connect a form service such as [Formspree](https://formspree.io) or [Netlify Forms](https://docs.netlify.com/forms/setup/). The comment in `js/script.js` shows where to add the submission code.

## Deployment

Because the site is static, you can host it on any static host, for example:

- **GitHub Pages:** in the repository settings, open *Pages*, choose the `main` branch and the root folder.
- **Netlify** or **Vercel:** drag the project folder in, or connect the repository.

## Before publishing

- Replace all placeholder text, including the agency name, email and phone number.
- Check the layout on both desktop and mobile widths.
- Connect a form service so enquiries reach you.

