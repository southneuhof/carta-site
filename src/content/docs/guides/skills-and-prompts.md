---
title: Ask for changes
description: Prompts for extending features, adding PDF or Excel exports, fixing bugs, and requesting read-only reviews.
---
## Extend a feature

When a change adds fields, permissions, or workflow steps, update and approve the plan first:

```text
Update the Suppliers plan so each supplier can store a tax ID and a PDF certificate attachment.
Ask me about any open validation or file rules, then wait for my approval.
```

After you approve the plan, build it:

```text
Build the approved tax ID and certificate changes for Suppliers.
Run all checks, verify the create and edit forms in a browser, and restart the app.
```

## Add PDF or Excel exports

```text
Add PDF and Excel exports to the Suppliers list.
Allow exports only for users with export-suppliers permission, and include only the visible columns.
```

## Fix a bug

State what should happen and what happens now, and ask for a test so the bug does not come back:

```text
Fix a bug in Suppliers.
When saving a supplier with a duplicate code in different capitalization, the app should reject it and show an error on the code field.
Right now, saving fails with a general error.
Add a test for this case, run all checks, and restart the app.
```

## Request a read-only review

```text
Review the Suppliers feature against its approved plan.
Check access rules, edge cases, and test coverage.
List any gaps, and do not make edits.
```
