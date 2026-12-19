---
title: Build your first feature
description: Add a Suppliers feature by describing your rules, approving a plan, and testing the result.
---
This guide adds a Suppliers feature to the starter app from [Get started](/docs/). Keep your app folder open in your agent.

## Step 1. Describe your rules

Paste this prompt into your agent:

```text
Plan a Suppliers feature for my app.

Rules:
- Each supplier has a code, name, contact email, and status (active or inactive).
- Supplier codes must be unique even if the capitalization differs (SUP-01 and sup-01 conflict).
- Users with manage-suppliers permission can create, edit, and deactivate suppliers.
- Users with view-suppliers permission can search and view suppliers, but cannot change them.
- Deactivated suppliers stay in the list for history and cannot be deleted.

Ask me only about open questions on behavior, access, or data. Do not build it yet.
```

Your agent drafts a plan for your review. Read through it and answer any open questions.

## Step 2. Approve the plan

Once the plan matches what you want, approve it:

```text
The Suppliers plan looks right. Approve it, and wait for me before building.
```

## Step 3. Build it

Tell your agent to build the approved plan:

```text
Build the approved Suppliers plan.
Run all checks, test the desktop and mobile screens in a browser, and restart the app when you finish.
Report what passed and any remaining gaps.
```

Your agent builds the database, pages, and permissions, checks its work, and starts your app again.

## Step 4. Try it in your browser

Open your app in the browser and test four things:

1. Open Suppliers in the sidebar.
2. Create a supplier with code `SUP-01`.
3. Try creating `sup-01` and confirm the app rejects the duplicate code.
4. Deactivate `SUP-01` and confirm it stays in the list.

You can also ask your agent to show you the desktop and mobile screenshots it captured.
