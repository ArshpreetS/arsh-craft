---
title: Why I rebuilt my portfolio
description: From a React single-page app to a mostly-static Astro site, and what I learned on the way.
date: 2026-12-17
tags: [astro, web]
draft: true
---

> **Draft template.** This post only shows on your local dev server (`npm run dev`).
> Rewrite it in your own words, then set `draft: false` to publish.

My [first portfolio](/projects/yap) was a React app with GSAP animations. It worked, but it shipped a lot of JavaScript to say "hi".

## What I wanted this time

- Pages that load as plain HTML
- Personality without a framework in the browser
- A place to write, with an RSS feed

## What I ended up with

Notes on the stack, the hover cards, the dock, and anything that broke along the way.

```ts
// Example: code blocks get syntax highlighting that follows the site theme.
const greet = (name: string) => `Hey, ${name}!`;
```

## What's next

What you would do differently, or plan to add.
