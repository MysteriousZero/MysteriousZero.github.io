# MysteriousZero.github.io

Official showcase site for the **MysteriousZero** open-source engineering collective, highlighting public projects including **Mind**, **Auth-Haven**, and **todoAPI**, along with organization members.

Built with **SvelteKit**, **Tailwind CSS**, and **Bun**, statically prerendered for GitHub Pages.

## Developing

Install dependencies and start the development server with Bun:

```sh
bun install
bun run dev
```

Or open it directly in a browser tab:

```sh
bun run dev -- --open
```

## Checks & Testing

```sh
bun run check
bunx eslint .
bun test src
```

## Building

Generate the static GitHub Pages output in `build/`:

```sh
bun run build
```

Preview the production build locally:

```sh
bun run preview
```
