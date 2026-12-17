---
title: arsh-craft
summary: This site. A fast, mostly-static portfolio with hover cards, a magnifying dock and almost no client JavaScript.
status: Building
stack:
  - { label: Astro, icon: siAstro }
  - { label: TypeScript, icon: siTypescript }
  - { label: Tailwind CSS, icon: siTailwindcss }
cover: ../../assets/projects/arsh-craft.png
coverAlt: Home page of arsh-craft showing the hero and about sections
repo: https://github.com/ArshpreetS/arsh-craft
date: 2026-12-17
---

A portfolio I actually care about. The goal: feel playful without shipping a framework to the browser.

## What's interesting

- **Static by default.** Built with Astro, so pages are plain HTML and CSS. The only shared client script is the page-transition router.
- **Hover cards.** Keywords in the about section pop up an image card that trails the cursor and tilts with mouse speed. They also work with the keyboard and on touch.
- **Dock navigation.** The bottom nav magnifies toward the cursor, macOS-style.
- **Accessible motion.** Every animation stops when the system asks for reduced motion.

## Next up

- Blog with RSS
- GitHub activity built at deploy time
