# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Vercel source export

The existing Nitro setup auto-detects Vercel without changing Lovable hosting. From the Lovable sandbox, run `bun scripts/export-vercel.ts /tmp/ashal-vercel` to export source and download the four logos into the export’s public files. Raw logos stay out of this repository. Use the exported folder for Vercel, with `bun install` and `bun run build`. Set `VITE_SITE_URL` to the final HTTPS site address so social image tags are absolute. Leave the output-directory override unset and do not add SPA rewrites. Without a final site address, share-image tags use the local asset path.
