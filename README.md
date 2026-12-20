# Kavo — Sneakers Store (`STEP IN STYLE`)

A responsive bilingual (English / Arabic with RTL & LTR support) sneakers e-commerce storefront built with HTML5, Tailwind CSS, custom CSS, vanilla JavaScript, and Supabase for order persistence.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?style=for-the-badge)](https://kavo-store-alpha.vercel.app/)
[![Repository](https://img.shields.io/badge/GitHub-AsmaaSeif%2Fkavo--store-181717?style=for-the-badge&logo=github)](https://github.com/AsmaaSeif/kavo-store)

## ✨ Key Features

- **Bilingual Experience:** Seamless switching between English (`LTR`) and Arabic (`RTL`) with `Cairo` and `Plus Jakarta Sans` typography.
- **Product Showcase & Variants:** Interactive sneaker cards displaying color descriptions and selectable shoe sizes.
- **Shopping Cart & Checkout:** Add/remove items, review order summaries, and submit orders directly to Supabase.
- **Supabase Order Integration:** Cart items are mapped into structured order records (`name`, `description`, `size`) inside the `orders` table.
- **Brand Identity & Social Links:** Custom inline SVG Kavo brand mark, SVG favicon (no `/favicon.ico` 404), and footer social links including TikTok.

## 🛠️ Tech Stack

- **Markup & Styling:** HTML5, Tailwind CSS (CDN), Custom CSS (`css/style.css`)
- **Scripting:** Vanilla JavaScript (`js/script.js`), Lucide Icons
- **Backend / Database:** Supabase (`orders` table)
- **Deployment:** Vercel (connected to GitHub `main` branch)

## 📁 Project Structure

```text
kavo-store/
├── css/
│   └── style.css
├── js/
│   └── script.js
└── index.html
