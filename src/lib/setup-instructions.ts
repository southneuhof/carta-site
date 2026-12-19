export const setupInstructions = `Help the user set up a new Carta app. Handle as much of the setup automatically as you can, explain progress in plain language, and do not assume the user has developer tools installed or knows terminal commands:

1. Check tools: detect the operating system and check whether Git, Node.js 24 or newer, and pnpm are installed.
2. Install missing tools: install any missing or outdated tools automatically using the standard method for the OS (such as winget on Windows, Homebrew or official installers on macOS, or the system package manager on Linux, plus \`npm install -g pnpm\` once Node.js is ready). Only ask the user to step in when an action requires their input (such as a system password, an OS install prompt, or restarting the terminal), then verify the installed versions before continuing.
3. Choose the target folder and scaffold Carta:
   - If the current working folder is empty (ignoring OS metadata files such as \`.DS_Store\` or \`Thumbs.db\`): set up Carta directly inside the current folder so the user does not have to switch folders. Remove any OS metadata file if needed, then run:
     - \`git clone --branch main --origin carta https://github.com/southneuhof/carta.git .\`
     - \`pnpm install --frozen-lockfile\`
     - \`pnpm setup:local\`
     - \`pnpm --filter @southneuhof/api db:migrate\`
     - \`pnpm --filter @southneuhof/api db:seed\`
   - If the current working folder is not empty: ask the user what to name the new app folder (or default to \`my-app\`), then run \`npx --yes create-carta-app@latest <folder-name>\`. Wait until setup finishes, and remind the user at the end to open that new folder in their agent before asking for new features.
4. Read project rules and verify: read \`AGENTS.md\` in the app folder, run \`pnpm module:preflight -- --needs api,web,test,storage\`, and start the dev server (\`pnpm dev\`) in the background so it stays running.
5. Hand off in plain language: share the running local URL (usually \`http://localhost:5181\`) and the starter administrator email and password (\`CARTA_ADMIN_EMAIL\` and \`CARTA_ADMIN_PASSWORD\` from \`apps/api/.env\`). Tell the user they can change the password later in Settings, and do not print other secrets. Ask what they would like to build first.

Note for future tasks in this app:
- Local development uses embedded PGlite under \`.local/db/\`, which allows one process at a time. Whenever you need to run database migrations, seeds, automated checks, or browser verification, stop any running \`pnpm dev\` process yourself and restart it afterward. Do not ask the user to start or stop \`pnpm dev\` manually.
- Keep explanations clear and free of unnecessary jargon.`

export function renderSetupMarkdown(siteUrl: URL): string {
  const llmsUrl = new URL('/llms.txt', siteUrl).href
  const fullUrl = new URL('/llms-full.txt', siteUrl).href
  const docsUrl = new URL('/docs/', siteUrl).href

  return [
    '# Set up Carta',
    '',
    '> Step-by-step instructions for installing tools, creating a new Carta app, and starting it locally.',
    '',
    `Source: ${docsUrl}`,
    '',
    setupInstructions,
    '',
    '## Documentation',
    '',
    `- [Documentation index](${llmsUrl})`,
    `- [Full documentation](${fullUrl})`,
    '',
  ].join('\n')
}
