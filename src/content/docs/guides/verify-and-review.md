---
title: Test and go live
description: Verify changes in your browser and see what you need to host the app.
---
## Run checks

After a build or fix, have your agent run automated checks and inspect the app in a browser:

```text
Verify the Suppliers feature.
Run all automated checks, open the list, create, and edit screens on desktop and mobile sizes, check for errors, and show me the screenshots.
Restart the app when you finish.
```

Checks verify that data, screens, and permissions match, and capture desktop and mobile screenshots you can inspect.

## Test the app yourself

Open your app in the browser and try four checks:

1. Create, edit, search, and filter records.
2. Submit invalid input, duplicate codes, or blocked status changes.
3. Sign in with a limited role and confirm protected actions stay blocked.
4. Reload the page after saving to confirm changes stay saved.

## Going live

Local runs keep data and uploaded files on your computer. To share the app with a team, you need:

- A host for the API and web app.
- A PostgreSQL database.
- An S3-compatible bucket (such as AWS S3 or Cloudflare R2) if the app uploads files.

See [Deploy and maintain](/docs/guides/configure-and-deploy/) for the setup steps.
