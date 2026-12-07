# 🐾  PawSwipe

PawSwipe is a single-page, swipe-style pet discovery UI built with Vite, React, TypeScript, Tailwind CSS, and shadcn-inspired components. It is intentionally frontend-only and uses the public pet API at https://pet.btholt.workers.dev/pets/random for sample pet data.

## 🛠️  What it includes

- A Tinder-inspired, playful card experience for browsing pets
- Simple Adopt / Pass actions with a polished card layout
- A shortlist area that stores the pets you liked
- Loading, error, and retry states for a smoother experience
- Clear, readable React components with minimal complexity

## 🚀 Tech stack

- Vite
- React
- TypeScript
- Tailwind CSS
- shadcn-style button component patterns
- Lucide icons

## 📂 Project structure

- src/App.tsx: the main one-page experience
- src/components/ui/button.tsx: reusable button component
- src/lib/utils.ts: class-name helper for Tailwind styling
- src/index.css: Tailwind entry and global styling

## 💡 Run locally

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal.

## Build

```bash
npm run build
```

## Notes

This version is UI-only. There is no authentication, no persistence, and no backend logic beyond fetching sample pet data from the public API.

## 👨‍💻 Author

Created by Yessenia Martin

---

Made with ❤️ for pet lovers.