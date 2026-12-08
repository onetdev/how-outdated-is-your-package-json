# How outdated is your package.json?

Quick, fast, small, secure - since it works on the client side - and informative tool for analyzing the age of your `package.json` dependencies. It only analyses top level dependencies to avoid complexity.

![Vercel Deploy](https://therealsujitk-vercel-badge.vercel.app/?app=how-outdated-is-your-package-json&style=for-the-badge)

## Tech

- [Next.JS](https://nextjs.org)
- [Vercel](https://vercel.com)
- [TypeScript](https://typescriptlang.org)

## Development

The project uses [mise](https://mise.jdx.dev) to manage Node.js and pnpm.

```sh
mise install
pnpm install
pnpm dev
```

Useful commands:

```sh
pnpm build        # production build
pnpm lint         # Biome lint and format checks
pnpm lint:fix     # apply Biome fixes
pnpm test         # run Vitest
pnpm type-check   # run the TypeScript compiler
```

Git hooks are managed by [Lefthook](https://lefthook.dev): staged files are
formatted with Biome, commit messages are validated with commitlint, and
pushes run the type check and test suite.
