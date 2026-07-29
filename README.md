# Glowera — Skin, Distilled 

A visually rich, single-page skincare brand website built with vanilla HTML, CSS, and JavaScript, featuring smooth GSAP-powered animations, an interactive shopping cart, wishlist, and checkout flow.

##  Features

- **Animated preloader** with progress counter and reveal curtain
- **Sticky, scroll-aware navbar** with blur/backdrop effect
- **Hero section** with parallax mouse movement and staggered text reveals
- **3D interactive product jar** — drag to rotate, auto-spins on idle
- **Ritual video section** with mute/unmute toggle
- **Bestsellers grid** rendered dynamically from a product data array
- **Shopping cart & wishlist drawers** with add/remove functionality
- **Checkout modal** with form validation and a success state
- **Newsletter subscription** form
- **Scroll-triggered reveal animations** using GSAP's ScrollTrigger
- **Magnetic buttons** that follow the cursor on hover
- Fully **responsive design** with `prefers-reduced-motion` support for accessibility

##  Built With

- **HTML**
- **CSS** (custom properties, responsive layout, no framework)
- **JavaScript **
- [GSAP 3.12.5](https://gsap.com/) + ScrollTrigger — for animations
- [Google Fonts](https://fonts.google.com/) — Fraunces & Inter

## Project Structure

```
glowera/
├── index.html      # Page markup
├── style.css        # All styling
├── script.js         # Cart, wishlist, checkout & animation logic
└── README.md        # Project documentation
```

##  Getting Started

No build tools or dependencies to install — this is a static site.

1. Clone the repository
   ```bash
   git clone https://github.com/<your-username>/glowera.git
   cd glowera
   ```
2. Open `index.html` directly in your browser, **or** serve it locally:
   ```bash
   npx serve .
   ```
   (or use the VS Code "Live Server" extension)

##  Deployment

This project can be deployed for free using **GitHub Pages**:

1. Push the project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under "Source," select the `main` branch and `/ (root)` folder.
4. Save — your site will be live at `https://<your-username>.github.io/<repo-name>/`.

## License

This project is open source and available for personal or educational use. Feel free to customize it for your own brand.

##  Author

Made with care by you — customize this section with your name and links!
