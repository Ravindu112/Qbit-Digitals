# Qbit Digitals

A responsive agency website built with Next.js 16, the App Router, React, TypeScript and CSS. The artwork, Inter and Sora fonts are hosted with the site.

## Open the download in VS Code

1. Extract the entire ZIP. Choose **File → Open Folder** in VS Code and select the `qbit-digitals` folder containing `package.json`.
2. Install [Node.js](https://nodejs.org/) if needed. Node 22 or 24 LTS works. Restart VS Code after installation.
3. Choose **Terminal → New Terminal**. On Windows, the Command Prompt terminal works if PowerShell has script restrictions.

## View the included build

Run this command in the extracted folder to serve the included `out` directory. It requires only Node.js.

```sh
npm run preview
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). Use the local URL so all fonts, images and scripts load. Stop the preview with **Ctrl+C** before starting the development server.

## Edit the site

Install the exact dependencies from the lockfile, then start development mode.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Save a file to see changes. For help in VS Code, install the [OpenAI Codex extension](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt) and open its sidebar with the Codex icon.

| File | What to edit |
| --- | --- |
| `app/page.tsx` | Homepage, navigation, headline, motion, studio and footer |
| `app/content.ts` | Services, portfolio concepts, FAQ and contact configuration |
| `app/brief.tsx` | Project brief form and sharing actions |
| `app/globals.css` | Colours, typography, layout, responsive breakpoints and animation |
| `app/layout.tsx` | Page title, description and fonts |
| `public/images/` | Local artwork and logo |

## Configure the business contact

The brief builder runs on the visitor’s device. It creates a text brief for review, copying, downloading or sharing with a compatible device. It does not submit to a server or store leads. To add a direct contact option, copy `.env.example` to `.env.local`, fill in either public value and restart development or rebuild the site.

- `NEXT_PUBLIC_QBIT_EMAIL` opens the visitor’s email app with a draft.
- `NEXT_PUBLIC_QBIT_WHATSAPP` opens a WhatsApp draft. Use digits only with the country code, such as 94 followed by the Sri Lankan number without its leading zero.

Visitors choose when to send the draft. Both settings are public. Keep credentials and secrets out of these fields. The two portfolio entries are labelled studio concepts. Replace them with confirmed client work as it becomes available.

## Build and deploy

```sh
npm run typecheck
npm run build
npm run preview
```

The build refreshes `out/`. Deploy the contents of `out/` at the root of a static host. Only that folder is needed for static hosting. The original editable files stay in the project folder. Third-party licence notices are in `public/licenses/`.
