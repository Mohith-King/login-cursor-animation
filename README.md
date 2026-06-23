# GSAP Container Moving

A small React + Vite demo that shows an animated 3D card tilt effect using GSAP and Tailwind CSS.

## What it does

- Renders a full-screen `Login` card demo inside a red background.
- Uses mouse movement to rotate a centered container with `gsap.to(...)`.
- Resets the card rotation when the mouse leaves the component.
- Built with React 19, Vite, Tailwind CSS, and GSAP.

## Key files

- `src/main.jsx` — app entry point, renders `<App />` into `#root`
- `src/App.jsx` — top-level component that wraps the app UI
- `src/component/Login.jsx` — main animated card component
- `src/index.css` — Tailwind CSS import and global styles
- `vite.config.js` — Vite configuration with React and Tailwind plugins
- `package.json` — dependencies and npm scripts

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Build for production

```bash
npm run build
```

## Preview production build

```bash
npm run preview
```

## Linting

```bash
npm run lint
```

## Notes

- The current `Login` component is a demo card with text content and no real form submission.
- The animation is controlled by mouse position over the outer wrapper using GSAP.
- Tailwind classes are used for layout, spacing, typography, and card styling.

## Customization ideas

- Replace the demo text with a real login form.
- Add a hover shadow, button interaction, or input transitions.
- Add mobile-friendly touch/tilt support.
- Use `useGSAP` or `useEffect` for cleaner animation management if needed.

## Browser support

This project works in modern browsers supported by Vite and React 19.
