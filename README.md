# 🚀 My Portfolio — Next.js + TypeScript + Three.js

A stunning portfolio with 3D animations built with Next.js 14, TypeScript, Tailwind CSS, and Three.js.

---

## ⚡ Quick Start (Step by Step)

### Step 1 — Install Node.js
Download and install Node.js from: https://nodejs.org  
(Choose the LTS version)

---

### Step 2 — Open the project folder
Unzip the downloaded folder, then open your terminal inside it.

**On Windows:** Right-click inside the folder → "Open in Terminal"  
**On Mac:** Right-click the folder → "New Terminal at Folder"

---

### Step 3 — Install dependencies
```bash
npm install
```
This will download all the libraries (Three.js, Framer Motion, etc.)

---

### Step 4 — Start the development server
```bash
npm run dev
```

---

### Step 5 — Open in browser
Go to: **http://localhost:3000**

🎉 Your portfolio is running!

---

## 📁 Project Structure

```
my-portfolio/
├── app/
│   ├── layout.tsx      ← Root layout (fonts, metadata)
│   ├── page.tsx        ← Main page (imports all sections)
│   └── globals.css     ← All global styles & animations
│
├── components/
│   ├── Navbar.tsx      ← Top navigation bar
│   ├── Hero.tsx        ← Hero section (imports 3D canvas)
│   ├── HeroCanvas.tsx  ← Three.js 3D animation (client only)
│   ├── Stats.tsx       ← Animated number counters
│   ├── About.tsx       ← About me section
│   ├── TechStack.tsx   ← Skills / tech grid
│   ├── Projects.tsx    ← Featured projects
│   ├── Contact.tsx     ← Contact section
│   ├── Footer.tsx      ← Footer
│   ├── Cursor.tsx      ← Custom glowing cursor
│   └── ScrollReveal.tsx← Scroll-triggered animations
│
├── package.json        ← Dependencies list
├── tailwind.config.ts  ← Tailwind configuration
├── tsconfig.json       ← TypeScript configuration
└── next.config.mjs     ← Next.js configuration
```

---

## ✏️ How to Customize

### Change your name
Open `components/About.tsx` → find `"Your Name"` → replace with your real name.

### Change projects
Open `components/Projects.tsx` → edit the `projects` array at the top.

### Change your email
Open `components/Contact.tsx` → find `hello@yourportfolio.com` → change it.

### Change colors
Open `app/globals.css` → edit the `:root` CSS variables at the top:
```css
--cyan:   #00d4ff;   ← main accent
--purple: #a855f7;   ← secondary accent
--gold:   #f59e0b;   ← tertiary accent
```

---

## 🛠️ Tech Stack Used

| Technology   | Purpose                        |
|------------- |-------------------------------|
| Next.js 14   | React framework (App Router)   |
| TypeScript   | Type-safe JavaScript           |
| Tailwind CSS | Utility-first CSS              |
| Three.js     | 3D graphics in the browser     |
| Framer Motion| Animations (ready to use)      |

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

Happy coding! 🎉
