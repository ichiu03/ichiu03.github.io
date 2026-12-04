# Content sections: where to edit

**What:** each section renders from a data array at the top of its component. Edit the data,
not the markup. Facts (roles, dates, numbers) come only from Ivan's resume; ask for it rather
than inventing or rounding.

| Section | File | Data |
|---|---|---|
| Experience (#experience) | `app/components/Experience.tsx` | `jobs` (newest first) |
| Projects (#projects) | `app/components/Projects.tsx` | `projects` (`name, context, problem, built, stack, result?, featured?, links?, details`), `agentRoles`; featured "How I build with AI agents" card is inline markup |
| Skills (#skills) | `app/components/Skills.tsx` | `courses`, `skillGroups`, `spoken` |
| Contact (#contact) | `app/components/Contact.tsx` | `EMAIL` const, `links` array |

- Experience: wrap standout numbers in the `Metric` helper (currently top 25 priorities, 10M+ users, 92%). Each job also has `details`
  (heading + bullet items) behind a native `<details>` "Read more", same pattern as Projects.
  Left off on purpose (see vision Decisions): Claritas, Exsilio's client name (NDA), the
  Decodables rule count and code-sale amount.
  Projects underlines `result` and the featured card's number with inline spans instead.
- Projects: each card shows a compact face; `details` (heading + bullet items) renders behind a
  native `<details>` "Read more", so it works without JS and stays static-export safe.
  `featured: true` spans both grid columns and lays its detail blocks out in three columns.
  Project facts come from the resume plus the project's own repo; never claim work in a team
  repo that the commit or PR history doesn't show as Ivan's.
- Contact: email and LinkedIn only (GitHub links removed 2026-12-04 at Ivan's request; no repo links anywhere). No form, no phone number, no street address, no PDF.
- The [smoke checks](running-tests.md) assert experience order and key facts, so update
  `scripts/smoke.mjs` when those change.
