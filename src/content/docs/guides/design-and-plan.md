---
title: Plan a feature
description: Decide when to plan first, write clear rules, approve designs, and keep business terms consistent.
---
Before adding a feature or changing data, access rules, or workflows, have your agent draft a plan first. Approved plans stay in your app folder so future changes follow the same rules.

## When to plan first

Small fixes do not need a plan.

| Request | What happens |
| --- | --- |
| Question about the app | Reads the app and answers without making changes |
| New feature | Drafts a plan for your approval |
| Rule, data, or access change | Updates the plan for your approval |
| Small fix within current rules | Applies the fix and runs checks |
| Shared term or app-wide decision | Records it so future features stay consistent |

## What to specify

Focus on the business decisions only you can make:

- **Access.** Say who can view, create, edit, approve, or delete records, and whether users can touch only their own records.
- **Data.** List required fields, unique fields including capitalization, calculated totals, and links to other features.
- **Workflows.** List valid statuses, who can change them, and what happens on conflicting updates.
- **History.** State whether records are deactivated, locked after approval, or deleted.
- **Files and exports.** State whether users attach files, print PDFs, or export Excel files.

Example prompt:

```text
Draft a plan for Purchase Orders.

Rules:
- Buyers create draft purchase orders linked to an active supplier.
- Submitting an order locks its line items and requires a manager to approve or reject it.
- Approved orders can be exported as PDF and Excel files.
- Only draft orders can be deleted, and only by the creator or an admin.

Ask me only about unresolved business rules. Do not build it yet.
```

## Review and approve a plan

When you change data, access, or behavior, your agent asks for approval again before building. Before approving, check that:

1. Access rules match who should see or edit data.
2. Error and conflict cases explain what happens and what the user sees.
3. The scope matches what you want in this round.

## Keep terms consistent

When your team uses specific names that could get mixed up, have your agent save them in your shared glossary:

```text
Save "Work Order" and "Dispatch" in our glossary.
Note that we avoid "Job" and "Ticket" because they are ambiguous.
```

## Record project-wide decisions

For app-wide rules that are hard to undo later, have your agent write them down:

```text
Record why financial records are deactivated instead of permanently deleted.
```

For how plans, glossaries, and decision records are stored in the repository, see [Architecture](/docs/how-carta-works/).
