# TailwindSample

Live Tailwind v4 playground for the presentation. React 18 + rsbuild.

```bash
pnpm install
pnpm start        # http://localhost:5180
```

No `tailwind.config.js`. The whole setup is `postcss.config.mjs` plus
`@import "tailwindcss"` in `src/styles/main.css`.

## Files to open on screen

| File | Shows |
| --- | --- |
| `src/styles/main.css` | `@theme`, `@utility`, `@custom-variant`, native nesting |
| `src/sections/Theme.jsx` | one token -> every utility family, runtime var swap |
| `src/sections/Breakpoints.jsx` | prefixes, custom `3xl:`, `@container` |
| `src/sections/Arbitrary.jsx` | arbitrary values, properties, variants |
| `src/sections/Nesting.jsx` | nested CSS, custom utility, custom variant |

## Things to tinker with mid-demo

- Change `--color-brand-500` in `main.css` -> every utility updates on save.
- Add `--color-whatever: hotpink;` to `@theme` -> `bg-whatever` works instantly.
- Change `--radius-card` or `--spacing-gutter` -> watch `rounded-card` / `p-gutter` move.
- Add a step to `@utility card-surface` -> `hover:` and `md:` versions follow.
- Drag the corner of the `@container` boxes.
- Type any `w-[…]` value you like.
