# Kunal Katira — Developer Portfolio (React + Vite + Tailwind)

Modern, fast, and fully responsive developer portfolio built with React, Vite, Tailwind CSS, and shadcn/ui. Includes a production-ready contact form powered by EmailJS — no backend required.

### Tech

- React 18 + Vite 5 (TypeScript)
- Tailwind CSS + shadcn/ui components
- EmailJS (client-side email delivery)

## ✨ Features

- Clean, responsive design with dark/light theme
- Sections: Hero, About, Skills, Services, Projects, Contact
- Accessible UI components (shadcn/ui)
- EmailJS contact form with toasts and loading states
- Easy branding: update title, favicon, and navbar logo quickly

## 🚀 Getting Started

1) Install dependencies
```bash
npm install
```

2) Configure EmailJS
- Open `src/config/email.ts` and paste your values:
  - `EMAILJS_PUBLIC_KEY`
  - `EMAILJS_SERVICE_ID`
  - `EMAILJS_TEMPLATE_ID`
- In your EmailJS template, make sure these variables exist: `from_name`, `reply_to`, `message`

3) Run locally
```bash
npm run dev
```
App runs at http://localhost:5173

## 🛠️ Scripts

```bash
npm run dev       # Start dev server
npm run build     # Production build (to dist/)
npm run preview   # Preview production build locally
```

## 🎨 Customize Branding

- Title and meta: `index.html`
- Favicon/tab icon: `public/favicon.svg` (SVG shows "KK" by default)
- Navbar logo text: `src/components/Navigation.tsx` (replace "KK" or import an image)
- Hero image: `src/assets/kunal-profile-new.jpg` (fallback to `/placeholder.svg` if missing)

## 📁 Project Structure

```txt
src/
  components/        # UI sections and shadcn/ui components
  pages/             # Routes (Index, NotFound)
  hooks/             # Custom hooks (toasts, etc.)
  lib/               # EmailJS helper, utilities
  assets/            # Images
  config/            # EmailJS config
  main.tsx           # App bootstrap
  App.tsx            # Providers and routes
public/
  favicon.svg        # Tab icon (editable)
  placeholder.svg
```

## 🌐 Deploy

Any static host works (Netlify, Vercel, GitHub Pages, Cloudflare Pages):
```bash
npm run build
# deploy the dist/ folder
```

## 💬 Contact Form Notes

- Uses EmailJS client SDK, so there’s no server to manage
- Errors surface in a toast; check browser console/network if delivery fails
- To store contacts in EmailJS, enable “Save Contacts” in your EmailJS template → Contacts tab, map `reply_to` and `from_name`

## 📄 License

This project is provided as-is for personal/portfolio use. You’re free to adapt it for your own site.
